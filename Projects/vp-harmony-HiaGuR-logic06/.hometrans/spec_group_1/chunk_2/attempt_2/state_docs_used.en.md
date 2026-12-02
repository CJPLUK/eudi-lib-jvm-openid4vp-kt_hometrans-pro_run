[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

state-docs: available

|value|scope|decorator|doc key|
|---|---|---|---|
|api,input,running,output|VM nested class rendered state|@ObservedV2 + @Trace|v2-observedv2-trace|

Official rule: When a property decorated with @Trace changes, only components associated with that property are notified to refresh.

## Platform API lookups

|api|catalog|documentId or key|section|API level|returned fields|conclusion|
|---|---|---|---|---|---|---|
|http.request|harmonyos-references|api-http|request (all 3 overloads)|6/12|result: expectDataType STRING passed; responseCode is server status|Initiate an HTTP network request to the URL, using a Promise for asynchronous execution.|
|http.createHttp/destroy|SDK .d.ts|@ohos.net.http.d.ts|createHttp / destroy|6|each request object created once, destroyed finally or cancellation|-|

api-docs: available

|cryptoFramework.generateRandomSync|harmonyos-references|api-crypto|generateRandomSync|10|DataBlob.data; length is bytes|Synchronously generate a random number of the specified length.|
|cryptoFramework.createVerify|harmonyos-references|api-crypto|createVerify|9/12|Verify init→verify; boolean is real signature result|Create a signature verification instance.|
|cryptoFramework.convertKeySync|harmonyos-references|api-crypto|convertKeySync|12|SPKI DER public key; null private key|Parse key data to generate an asymmetric key object, using a synchronous method.|

|uri.URI|harmonyos-references|js-apis-uri|constructor|8/12|no returned fields used; original literal retained|The constructor creates a URI object by parsing the input URI string according to the RFC3986 specification and splitting it into components such as scheme, userInfo, host, port, path, query, and fragment.|

API semantics read count: 5/5 (http.request, generateRandomSync, createVerify, convertKeySync, uri.URI); no additional semantics lookup was performed.
