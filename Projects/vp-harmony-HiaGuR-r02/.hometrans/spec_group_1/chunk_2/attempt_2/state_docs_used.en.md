[Chinese original](state_docs_used.md) · [English document index](../../../../../../DOCUMENTS.en.md)

# chunk:g1c2 attempt 2

state-docs: not-applicable

All code added in this attempt is protocol/runtime infrastructure that has not been wired in; it adds or changes no UI state decorators. The v2-observedv2-trace and v2-param summaries were read to verify the existing V2 boundaries; this attempt did not modify the decorators or rendering state of ApiViewModel or ApiDetailView.

## Platform API lookups

api-docs: unavailable

Semantic evidence has been obtained for some APIs; only SDK shape confirmation is available for UTF8 encoding/decoding and Base64 encoding, so the entire block is not declared available.

| api | catalog | documentId or key | section | API level | returned fields | conclusion |
|---|---|---|---|---|---|---|
| Base64Helper.decodeSync | harmonyos-references | js-apis-util (returned by the wrapper's read-id) | decodeSync 1/2 | 12 | Uint8Array has no layout units | Decode the input parameters and output the corresponding Uint8Array object. Use BASIC_URL_SAFE; do not treat ordinary Base64 as URL-safe encoding. |
| HttpRequest.request | harmonyos-references | api-http/js-apis-http | All three request overloads were read in full | 12, compatible with 24 | result: expectDataType STRING was supplied; responseCode: the SDK JSDoc for server status code was read | Initiate an HTTP network request to the URL, using a Promise for asynchronous execution. Use the Promise overload and extraData (the documented API26 body/queryParams were not used). |
| HttpRequest.destroy | harmonyos-references | api-http/js-apis-http | destroy | 12 | - | Terminate the HTTP request task and release system resources. Destroy it once on cancellation; finally does not destroy an already cancelled request again. |
| Base64Helper.encodeToStringSync | SDK .d.ts | @ohos.util.d.ts:3291 | - | 12 | string | - |
| TextDecoder.create/decodeToString | SDK .d.ts | @ohos.util.d.ts:657、734 | - | 12 | UTF8 string | - |
| TextEncoder.encodeInto | SDK .d.ts | @ohos.util.d.ts:918 | - | 12 | Uint8Array | - |

api-docs unavailable items: no separate official semantic pages were obtained for the last three items; the gaps are recorded explicitly, and verification is not claimed to be complete. No measurement APIs or returned numeric values participate in layout calculations.
