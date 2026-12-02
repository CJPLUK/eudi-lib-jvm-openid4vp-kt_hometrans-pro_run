import { ApiDescriptor, PUBLIC_CALLS } from '../catalog/ApiCatalog';

export const HOME_TITLE: string = 'EUDI OpenID4VP API 测试';
export const HOME_EXPLANATION: string = '每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {"$ref":"@1"} 传入。网络请求只在点击相关 API 后执行。';
export const SEARCH_HINT: string = '搜索类型、方法或 API 编号';
export const SERIALIZER_EXPLANATION: string = '填入 {"json": <样本>} 可查看编码结果和往返后的 JSON。输入 {} 返回序列化器引用。';
export const ARGUMENT_EXPLANATION: string = '复杂参数可填构造器字段；接口可填 {"$type":"完整具体类型名", ...字段} 或现有对象引用。省略的可选构造参数使用库默认值。HTTP 客户端默认使用真实网络；填写 responses 可指定可复现的模拟响应。';

// One instance belongs to the retained home destination. Returning from a call
// changes the selection only, so the user's search and matching order survive.
@ObservedV2
export class CatalogViewModel {
  @Trace search: string = '';
  @Trace entries: ApiDescriptor[] = PUBLIC_CALLS.slice();
  @Trace selected: ApiDescriptor | undefined = undefined;
  @Trace input: string = '';

  setSearch(text: string): void {
    this.search = text;
    const needle = text.toLowerCase();
    this.entries = PUBLIC_CALLS.filter((api: ApiDescriptor): boolean =>
      api.title.toLowerCase().includes(needle) || api.id.toLowerCase().includes(needle));
  }

  statistics(): string {
    return `公开可调用项：${PUBLIC_CALLS.length}；当前显示：${this.entries.length}`;
  }

  select(id?: string): boolean {
    this.selected = id === undefined ? undefined :
      PUBLIC_CALLS.find((api: ApiDescriptor): boolean => api.id === id);
    if (this.selected === undefined) {
      return false;
    }
    this.input = parameterSample(this.selected);
    return true;
  }

  close(): void {
    this.selected = undefined;
  }
}

export function parameterSample(api: ApiDescriptor): string {
  const types = JSON.parse(api.parameters) as Record<string, string>;
  const sample: Record<string, Object | null> = {};
  Object.keys(types).forEach((name: string): void => {
    const type = types[name];
    if (name === '_receiver' || name === '_extension') {
      const ref: Record<string, string> = { '$ref': '@1' };
      sample[name] = ref;
    } else if (type.trim().endsWith('?')) {
      sample[name] = null;
    } else if (type.startsWith('String')) {
      sample[name] = '';
    } else if (type.startsWith('Boolean')) {
      sample[name] = false;
    } else if (type.startsWith('Int') || type.startsWith('Long')) {
      sample[name] = 1;
    } else if (type.startsWith('List') || type.startsWith('Set') || type.startsWith('Collection')) {
      const items: Object[] = [];
      sample[name] = items;
    } else {
      const fields: Record<string, Object> = {};
      sample[name] = fields;
    }
  });
  return JSON.stringify(sample, null, 4);
}
