import { common } from '@kit.AbilityKit';
import { preferences } from '@kit.ArkData';
import { ApiCatalogModel } from '../model/ApiCatalogModel';
import { ApiDetailDescriptor } from './ApiViewModel';

@ObservedV2
export class MainViewModel {
  @Trace query: string = '';
  @Trace entries: ApiDetailDescriptor[] = ApiCatalogModel.all;
  @Trace error: string = '';
  private store: preferences.Preferences | undefined = undefined;
  private writes: Promise<void> = Promise.resolve();
  private revision: number = 0;
  private initialization: Promise<void> | undefined = undefined;
  readonly total: number = ApiCatalogModel.all.length;

  initialize(context: common.Context): Promise<void> {
    if (this.initialization === undefined) this.initialization = this.restore(context);
    return this.initialization;
  }

  private async restore(context: common.Context): Promise<void> {
    const revision = this.revision;
    try {
      const store = await preferences.getPreferences(context, { name: 'catalog' });
      const saved = await store.get('search_query', '');
      const exists = await store.has('search_query');
      this.store = store;
      // Input remains usable during I/O; a late restore must not erase a newer edit.
      if (revision === this.revision) this.filter(typeof saved === 'string' ? saved : '');
      if (!exists || revision !== this.revision) this.persist(this.query);
    } catch (e) { this.error = '搜索记录读取失败：' + String(e); }
  }

  filter(value: string): void {
    this.query = value;
    const needle = value.toLowerCase();
    this.entries = ApiCatalogModel.all.filter((api: ApiDetailDescriptor): boolean =>
      api.title.toLowerCase().includes(needle) || api.id.toLowerCase().includes(needle));
  }

  updateQuery(value: string): void {
    this.revision++;
    this.filter(value);
    this.persist(value);
  }

  private persist(value: string): void {
    const store = this.store;
    if (store !== undefined) {
      this.writes = this.writes.then(async (): Promise<void> => {
        await store.put('search_query', value);
        await store.flush();
      }).catch((e: Error): void => { this.error = '搜索记录保存失败：' + e.message; });
    }
  }
}
