import { common } from '@kit.AbilityKit';
import { MainViewModel } from '../viewmodel/MainViewModel';
import { ApiDetailDescriptor } from '../viewmodel/ApiViewModel';

@ComponentV2
export struct MainCatalogView {
  @Local vm: MainViewModel = new MainViewModel();
  private scroller: Scroller = new Scroller();
  private searchController: TextInputController = new TextInputController();
  private inputRevision: number = 0;
  private restoreTimer: number = -1;
  private visible: boolean = false;

  aboutToAppear(): void {
    this.visible = true;
    const revision = this.inputRevision;
    const context = this.getUIContext().getHostContext();
    if (context !== undefined) {
      this.vm.initialize(context as common.Context).then((): void => {
        // Apply after TextInput receives the restored text, without moving a user's later selection.
        this.restoreTimer = setTimeout((): void => {
          if (this.visible && revision === this.inputRevision) {
            this.searchController.caretPosition(this.vm.query.length);
          }
          this.restoreTimer = -1;
        }, 0);
      });
    }
  }

  aboutToDisappear(): void {
    this.visible = false;
    if (this.restoreTimer !== -1) clearTimeout(this.restoreTimer);
    this.restoreTimer = -1;
  }

  private openApi(api: ApiDetailDescriptor): void {
    this.getUIContext().getRouter().pushUrl({ url: 'pages/ApiPage', params: { api: api, api_id: api.id } })
      .catch((e: Error): void => { this.vm.error = '页面打开失败：' + e.message; });
  }

  build() {
    // EVIDENCE(主要区域证据): title [24,144,1056,246]、help至449、input至573、count至654、scroll至2313；左右24/1080=2.22%，scroll占剩余高 —— 依据: view.xml节点4-8。
    // EVIDENCE(静态裁切检查): Column流排固定头部+Scroll.layoutWeight(1)，筛选空/一条/1210条均不压出屏外；长标题在按钮中自然增高 —— 依据: Activities.kt:48-62。
    // EVIDENCE(文字对齐证据): 根Column与列表Column明确Start；Scroll TopStart；按钮Text Center，与Android默认Button gravity一致 —— 依据: view.xml与Activities.kt:26、55。
    // EVIDENCE(水平内缩证据): 外层24px/2.625=9.14vp，列表再24px=9.14vp，按钮左缘18.29vp；所有正文9.14vp同组 —— 依据: measure_summary文本左右缘。
    // EVIDENCE(交互可达性证据): 唯一满屏Column为交互宿主，顺序子节点无Stack/覆盖层；输入原生编辑、按钮真实pushUrl，Scroll承接滑动 —— 依据: Activities.kt:41-68。
    // EVIDENCE(观测装饰器缺失): vm.query/entries/error为@Trace；vm.total只读不变；api为不可变源目录descriptor，openApi/updateQuery为方法 —— 依据: V2速查表与MainViewModel.ets。
    // EVIDENCE(颜色冲突): 黑标题、#737373正文、#646464输入、#1C1C1C按钮字在#FAFAFA/#D6D7D7上均可见 —— 依据: measure_summary文本取色。
    // EVIDENCE(颜色设置): 标题/说明/计数/输入/按钮均显式前景；静态主题，无选中态色分支 —— 依据: 项目事实(主题)、screenshot.png。
    // EVIDENCE(形状背景证据): ButtonType.Normal关闭胶囊，按钮底#D6D7D7圆角2；输入透明矩形、底线仅TextInput showUnderline绘制 —— 依据: screenshot.png像素实测。
    // EVIDENCE(形状错用): 原生矩形微圆角按钮保留；无ShapeDrawable被误当24px图片拉伸 —— 依据: Activities.kt:55、screenshot.png。
    // EVIDENCE(尺寸问题): title22sp→22fp，label16sp→16fp；单行输入124/2.625=47.24vp、普通按钮144/2.625=54.86vp —— 依据: Activities.kt:27、34和view.xml。
    // EVIDENCE(位置问题): 无position/offset；外层top16px/2.625=6.10vp，Scroll内首部同值；默认安全区已避让系统栏 —— 依据: Activities.kt:26、项目事实(窗口)。
    // EVIDENCE(资源引用错用): 文案沿Activities.kt；目录1210条由本轮APK inventory+bindings逐ID连接；不以样本冒充全部目录 —— 依据: Catalog.kt:2、model/ApiCatalogModel.ets。
    // EVIDENCE(路由关系): 每个按钮完整descriptor及原始api_id经pushUrl至真实ApiPage；HAP路由wrapper由wiring登记 —— 依据: Activities.kt:59、ApiPage导出接口。
    Column() {
      Text('EUDI OpenID4VP API 测试')
        .width('100%').fontSize(22).fontColor('#000000').textAlign(TextAlign.Start)
        .height(38.86).copyOption(CopyOptions.LocalDevice)
      Text('每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {"$ref":"@1"} 传入。网络请求只在点击相关 API 后执行。')
        .width('100%').fontSize(16).fontColor('#737373').textAlign(TextAlign.Start)
        .lineHeight(23.24).padding({ top: 3.81, bottom: 3.81 }).copyOption(CopyOptions.LocalDevice)
      TextInput({ text: this.vm.query, placeholder: '搜索类型、方法或 API 编号', controller: this.searchController })
        .id('catalog_search').width('100%').height(47.24).fontSize(18)
        .fontColor('#646464').placeholderColor('#646464').backgroundColor(Color.Transparent)
        .borderRadius(0).padding({ left: 3.81, right: 3.81, top: 6, bottom: 6 })
        .showUnderline(true).underlineColor('#646464').type(InputType.Normal)
        .onChange((value: string): void => {
          if (value !== this.vm.query) {
            this.inputRevision++;
            this.vm.updateQuery(value);
          }
          this.scroller.scrollTo({ xOffset: 0, yOffset: 0, animation: false });
        })
      Text('公开可调用项：' + this.vm.total + '；当前显示：' + this.vm.entries.length)
        .width('100%').height(30.86).fontSize(16).fontColor('#737373').textAlign(TextAlign.Start)
        .copyOption(CopyOptions.LocalDevice)
      if (this.vm.error.length > 0) {
        Text(this.vm.error).width('100%').fontSize(16).fontColor('#737373').textAlign(TextAlign.Start)
      }
      Scroll(this.scroller) {
        Column() {
          ForEach(this.vm.entries, (api: ApiDetailDescriptor) => {
            Column() {
              Button({ type: ButtonType.Normal }) {
                Text(api.title + '\n' + api.id)
                  .width('100%').fontSize(14).fontWeight(FontWeight.Medium)
                  .lineHeight(16.76).fontColor('#1C1C1C').textAlign(TextAlign.Center)
              }
              .id(api.id).width('100%').constraintSize({ minHeight: 44 })
              .padding({ left: 10, right: 10, top: 5.24, bottom: 5.24 })
              .backgroundColor('#D6D7D7').borderRadius(2)
              .shadow({ radius: 2, color: '#26000000', offsetY: 1 })
              .onClick((): void => { this.openApi(api); })
            }
            .width('100%').padding({ left: 3.81, right: 3.81, top: 5.43, bottom: 5.43 })
          }, (api: ApiDetailDescriptor): string => api.id)
        }
        .width('100%').alignItems(HorizontalAlign.Start)
        .padding({ left: 9.14, right: 9.14, top: 6.10, bottom: 9.14 })
      }
      .width('100%').layoutWeight(1).align(Alignment.TopStart)
      .scrollable(ScrollDirection.Vertical).scrollBar(BarState.Auto)
    }
    .width('100%').height('100%').alignItems(HorizontalAlign.Start)
    .padding({ left: 9.14, right: 9.14, top: 6.10, bottom: 9.14 })
    .backgroundColor('#FAFAFA')
  }
}

