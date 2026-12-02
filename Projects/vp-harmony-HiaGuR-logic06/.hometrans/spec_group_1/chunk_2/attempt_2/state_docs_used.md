state-docs: available

|value|scope|decorator|doc key|
|---|---|---|---|
|api,input,running,output|VM nested class rendered state|@ObservedV2 + @Trace|v2-observedv2-trace|

官方规则：被@Trace装饰器装饰的属性property变化时，仅会通知property关联的组件进行刷新。

## Platform API lookups

|api|catalog|documentId or key|section|API level|returned fields|conclusion|
|---|---|---|---|---|---|---|
|http.request|harmonyos-references|api-http|request (all 3 overloads)|6/12|result: expectDataType STRING passed; responseCode is server status|根据URL地址，发起HTTP网络请求，使用Promise方式作为异步方法。|
|http.createHttp/destroy|SDK .d.ts|@ohos.net.http.d.ts|createHttp / destroy|6|each request object created once, destroyed finally or cancellation|-|

api-docs: available

|cryptoFramework.generateRandomSync|harmonyos-references|api-crypto|generateRandomSync|10|DataBlob.data; length is bytes|同步生成指定长度的随机数。|
|cryptoFramework.createVerify|harmonyos-references|api-crypto|createVerify|9/12|Verify init→verify; boolean is real signature result|创建验签实例。|
|cryptoFramework.convertKeySync|harmonyos-references|api-crypto|convertKeySync|12|SPKI DER public key; null private key|解析密钥数据，生成非对称密钥对象。使用同步方法。|

|uri.URI|harmonyos-references|js-apis-uri|constructor|8/12|no returned fields used; original literal retained|构造函数用于创建URI对象，将输入的URI字符串按照RFC3986规范解析并分解为scheme、userInfo、host、port、path、query和fragment等组件。|

API semantics read count: 5/5 (http.request, generateRandomSync, createVerify, convertKeySync, uri.URI); no additional semantics lookup was performed.
