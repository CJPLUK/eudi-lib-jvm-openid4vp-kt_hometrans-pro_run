import http from './http-adapter.ts';
import { PublicValue } from './PublicValues.ts';

export class InvocationCancelled extends Error {
  constructor() { super('The invocation was cancelled'); this.name = 'CancellationException'; }
}
export class InvocationTask {
  private cancelled: boolean = false;
  private requests: Set<http.HttpRequest> = new Set<http.HttpRequest>();
  check(): void { if (this.cancelled) { throw new InvocationCancelled(); } }
  add(request: http.HttpRequest): void { this.check(); this.requests.add(request); }
  remove(request: http.HttpRequest): boolean { return this.requests.delete(request); }
  cancel(): void {
    this.cancelled = true;
    this.requests.forEach((request: http.HttpRequest) => request.destroy()); this.requests.clear();
  }
}
export class NativeHttpResponse {
  status: number; body: string;
  constructor(status: number, body: string) { this.status = status; this.body = body; }
}
export class PublicHttp {
  static client(input: PublicValue): PublicValue {
    const value = new PublicValue('HttpClient');
    // Presence of the responses OBJECT, including {}, selects mock-engine mode.
    const responses = input.field('responses');
    if (responses.kind === 'object') { value.fields.set('responses', responses); }
    return value;
  }
  static async request(client: PublicValue, target: string, method: string,
    accept: string, form: string | undefined, task: InvocationTask): Promise<NativeHttpResponse> {
    task.check();
    const responses = client.fields.get('responses');
    if (responses !== undefined) {
      const configured = responses.fields.get(target);
      if (configured === undefined || configured.kind !== 'object') { throw new Error(`No mock response for ${target}`); }
      const status = configured.field('status'); const body = configured.field('body');
      if (status.kind !== 'null' && (typeof status.scalar !== 'number' || !Number.isInteger(status.scalar))) {
        throw new Error('Mock response status must be an integer');
      }
      if (body.kind !== 'null' && typeof body.scalar !== 'string') { throw new Error('Mock response body must be a string'); }
      return new NativeHttpResponse(status.kind === 'null' ? 200 : Number(status.scalar), body.kind === 'null' ? '{}' : body.text());
    }
    const request = http.createHttp(); task.add(request);
    try {
      const headers: Record<string,string> = { 'Accept': accept };
      if (form !== undefined) { headers['Content-Type'] = 'application/x-www-form-urlencoded'; }
      const response = await request.request(target, {
        method: method === 'POST' ? http.RequestMethod.POST : http.RequestMethod.GET,
        header: headers, extraData: form ?? '', expectDataType: http.HttpDataType.STRING,
        connectTimeout: 30000, readTimeout: 30000
      });
      task.check();
      // @ohos.net.http.d.ts HttpResponse.result: expectDataType determines the result shape.
      if (typeof response.result !== 'string') { throw new Error('HTTP response was not returned as text'); }
      // responseCode is the server status, not a platform success flag. Caller decides protocol status.
      return new NativeHttpResponse(Number(response.responseCode), response.result);
    } catch (error) { task.check(); throw error; }
    finally { if (task.remove(request)) { request.destroy(); } }
  }
  static form(value: PublicValue): string {
    const rows: string[] = [];
    value.fields.forEach((field: PublicValue, key: string) => {
      const text = field.kind === 'scalar' ? field.text() : field.json();
      rows.push(`${PublicHttp.formPart(key)}=${PublicHttp.formPart(text)}`);
    }); return rows.join('&');
  }
  private static formPart(text: string): string {
    return encodeURIComponent(text).replace(/%20/g, '+').replace(/[!'()~]/g,
      (char: string) => '%' + char.charCodeAt(0).toString(16).toUpperCase());
  }
}
