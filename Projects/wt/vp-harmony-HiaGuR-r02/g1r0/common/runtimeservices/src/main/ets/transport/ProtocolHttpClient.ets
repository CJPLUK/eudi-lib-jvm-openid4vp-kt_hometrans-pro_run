import { http } from '@kit.NetworkKit';

export interface ConfiguredResponse { body?: string; status?: number; }
export interface ProtocolResponse { body: string; status: number; }

export class CallCancelled extends Error {
  constructor() { super('Call cancelled'); this.name = 'CancellationException'; }
}

/** One lifetime per public call, including every exchange in a resolving/dispatch chain. */
export class CallLifetime {
  private cancelled: boolean = false;
  private cancellation: Error = new CallCancelled();
  private requests: Set<http.HttpRequest> = new Set<http.HttpRequest>();
  private readonly startedAt: number = Date.now();

  check(): void {
    if (this.cancelled) throw this.cancellation;
    if (Date.now() - this.startedAt >= 30000) {
      const error = new Error('Timed out waiting for 30000 ms');
      error.name = 'TimeoutCancellationException';
      this.cancel(error);
      throw error;
    }
  }
  remaining(): number { this.check(); return Math.max(1, 30000 - (Date.now() - this.startedAt)); }
  add(request: http.HttpRequest): void { this.check(); this.requests.add(request); }
  remove(request: http.HttpRequest): void { this.requests.delete(request); }
  cancel(reason: Error = new CallCancelled()): void {
    if (this.cancelled) return;
    this.cancelled = true;
    this.cancellation = reason;
    this.requests.forEach((request: http.HttpRequest): void => { request.destroy(); });
    this.requests.clear();
  }
  get isCancelled(): boolean { return this.cancelled; }
}

/** Exact URL response fixtures are an explicit input feature of the original runtime. */
export class ProtocolHttpClient {
  private readonly responses: Record<string, ConfiguredResponse> | undefined;
  constructor(responses: Record<string, ConfiguredResponse> | undefined = undefined) {
    this.responses = responses;
  }
  async exchange(url: string, method: http.RequestMethod, headers: Record<string, string>, body: string | undefined,
    lifetime: CallLifetime): Promise<ProtocolResponse> {
    lifetime.check();
    if (this.responses !== undefined) {
      // Do not normalize URL, remove its query, or match a path prefix.
      const response = this.responses[url];
      if (response === undefined || response === null) throw new Error('No mock response for ' + url);
      const status = response.status ?? 200;
      if (!Number.isInteger(status)) throw new Error('HTTP response status must be an integer');
      if (response.body !== undefined && typeof response.body !== 'string') throw new Error('HTTP response body must be a string');
      return { status: status, body: response.body ?? '{}' };
    }
    const request = http.createHttp();
    lifetime.add(request);
    try {
      const timeout = lifetime.remaining();
      const options: http.HttpRequestOptions = {
        method: method, header: headers, expectDataType: http.HttpDataType.STRING,
        usingCache: false, connectTimeout: timeout, readTimeout: timeout
      };
      if (body !== undefined) options.extraData = body;
      const response = await request.request(url, options);
      lifetime.check();
      if (typeof response.result !== 'string') throw new Error('HTTP response is not text');
      return { status: response.responseCode, body: response.result };
    } catch (error) {
      if (lifetime.isCancelled) lifetime.check();
      throw error;
    } finally {
      lifetime.remove(request);
      if (!lifetime.isCancelled) request.destroy();
    }
  }
  get(url: string, accept: string, lifetime: CallLifetime): Promise<ProtocolResponse> {
    return this.exchange(url, http.RequestMethod.GET, { 'Accept': accept }, undefined, lifetime);
  }
  postForm(url: string, fields: Record<string, string>, accept: string, lifetime: CallLifetime): Promise<ProtocolResponse> {
    const encoded = Object.keys(fields).map((key: string): string =>
      ProtocolHttpClient.formEncode(key) + '=' + ProtocolHttpClient.formEncode(fields[key])).join('&');
    return this.exchange(url, http.RequestMethod.POST,
      { 'Accept': accept, 'Content-Type': 'application/x-www-form-urlencoded' }, encoded, lifetime);
  }
  private static formEncode(value: string): string {
    return encodeURIComponent(value).replace(/%20/g, '+').replace(/[!'()~]/g,
      (value: string): string => '%' + value.charCodeAt(0).toString(16).toUpperCase());
  }
}
