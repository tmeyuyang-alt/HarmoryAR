import webview from '@ohos.web.webview';

@Entry
@Component
struct Index {
  private controller: webview.WebviewController = new webview.WebviewController();

  aboutToAppear() {
    webview.initialize();
  }

  build() {
    Column() {
      Web({ src: 'resource://rawfile/index.html', controller: this.controller })
        .width('100%')
        .height('100%')
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F8FAFC');
  }
}
