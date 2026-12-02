[Chinese original](%E5%85%AC%E5%BC%80%E8%B0%83%E7%94%A8%E7%9B%AE%E5%BD%95%E4%B8%8E%E5%AE%9E%E6%97%B6%E6%90%9C%E7%B4%A2-SPEC.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

# Public API Call Catalog and Live Search SPEC

The application home page displays the complete test catalog assembled from actual public API call bindings. Users can view the name and number of each call, filter entries using search text, and see the total catalog count and current displayed count in real time. Selecting an entry opens the parameter and execution page corresponding to its number. The home page itself handles only catalog browsing, search filtering, and navigation, and does not initiate protocol network requests.

## Scenario 1
### Scenario Overview
Display the actual public API call catalog on first entry
### Scenario Logic Steps
- 1. The user opens the public API catalog page after launching the application.
- 2. The page displays the title “EUDI OpenID4VP API 测试” (“EUDI API Testing”) and the description “每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {"$ref":"@1"} 传入。网络请求只在点击相关 API 后执行。” (“Each button invokes the corresponding actual public API. Input supports JSON; an @number produced by a previous call can be passed using the reference syntax shown. Network requests are executed only after the relevant API is clicked.”).
- 3. Display all entries in the order of the built-in public API call catalog, with each button showing the entry name and API number.
- 4. Display the total number of catalog entries after “公开可调用项：” (“Publicly callable items:”) and the current number of entries after “当前显示：” (“Currently displayed:”); the search field placeholder is “搜索类型、方法或 API 编号” (“Search by type, method, or API number”).

## Scenario 2
### Scenario Overview
Display entries whose names or numbers match the entered search text
### Scenario Logic Steps
- 1. The user enters search text in the search field on the catalog page.
- 2. Perform case-insensitive substring matching against entry names and API numbers without trimming leading or trailing whitespace from the user's input.
- 3. Remove the previously displayed entries, then display matching buttons in the original catalog order, retaining the public total count and updating the currently displayed count.

## Scenario 3
### Scenario Overview
Display an empty list and a zero count when the search text has no matches
### Scenario Logic Steps
- 1. The user enters search text on the catalog page that matches neither a name nor an API number.
- 2. Display no entry buttons when neither the name nor the number contains the text.
- 3. Retain the total public API call count and display 0 after “当前显示：” (“Currently displayed:”).

## Scenario 4
### Scenario Overview
Restore the complete call catalog after clearing the search text
### Scenario Logic Steps
- 1. The user clears the search field on a catalog page that already contains filter text.
- 2. Empty text matches the name or number of every entry, so redisplay all entry buttons in the original catalog order.
- 3. The currently displayed count returns to the total public API call count.

## Scenario 5
### Scenario Overview
Open the corresponding parameter page after clicking a call entry in the catalog
### Scenario Logic Steps
- 1. The user clicks a public API entry button on the catalog page.
- 2. Pass the entry's API number to the call details page as api_id.
- 3. Open the call details page corresponding to the selected number; clicking the catalog entry does not itself execute that public API call.

## Android code reference
- vpapp/src/main/kotlin/Activities.kt:32
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/Activities.kt:40
- vpapp/src/main/kotlin/Activities.kt:45
