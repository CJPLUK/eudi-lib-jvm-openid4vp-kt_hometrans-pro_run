[Chinese original](%E5%85%AC%E5%BC%80API%E7%9B%AE%E5%BD%95%E4%B8%8E%E6%90%9C%E7%B4%A2-SPEC.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

# Public API Catalog and Search SPEC

The public API call catalog provides access to all actual public API call entries in the application, displaying usage information, a search box, the total count, and the currently displayed count. Users can filter instantly by name or ID. The original search text is saved locally and restored on reentry; selecting an entry opens the call details with its corresponding ID. The catalog handles lookup and navigation, while execution is explicitly triggered by the user in the call details. Content remains readable when system edge insets change.

## Scenario 1
### Scenario Overview
Display the complete call catalog on first entry
### Scenario Logic Steps
- 1. Enter the public API call catalog from the application launch entry point. If the local catalog has no search_query string, create an empty-string record.
- 2. Show the title “EUDI OpenID4VP API 测试” (“EUDI OpenID4VP API Tests”) and the description “每个按钮调用对应的真实公开 API。输入支持 JSON；前次调用产生的 @编号可通过 {"$ref":"@1"} 传入。网络请求只在点击相关 API 后执行。” (“Each button invokes the corresponding public API. Enter parameters as JSON. To reuse an object from a previous call, pass its @ID using the $ref syntax shown. The app sends a network request only after you click the relevant API button.”).
- 3. Display the hint “搜索类型、方法或 API 编号” (“Search by type, method, or API ID”). Display all 1210 entries in the actual catalog order for this run, with the actual name on the first line of each button and the ID on the second line. The count text is “公开可调用项：1210；当前显示：1210” (“Publicly callable entries: total; currently displayed: count”).

## Scenario 2
### Scenario Overview
Restore the saved search on reentry
### Scenario Logic Steps
- 1. Reenter the public API call catalog with a search_query string already saved in catalog; default to an empty string if no string is retrieved.
- 2. Display the saved original string in the search box with the cursor at the end, and restore the matching list using case-insensitive substring matching against titles or IDs.
- 3. The count area displays “公开可调用项：总数；当前显示：匹配数” (“Publicly callable entries: total; currently displayed: matching count”) based on the actual catalog and matching results. Each button continues to display its actual name and ID.

## Scenario 3
### Scenario Overview
Save and filter search input immediately
### Scenario Logic Steps
- 1. Enter search text in the public API call catalog, choosing text that matches an actual title or ID.
- 2. Write the input unchanged as a string to search_query in catalog, with an empty string as the default. Do not trim leading or trailing whitespace when matching; an entry matches if its title or ID contains the input, case-insensitively.
- 3. Immediately rebuild the matching button list and update “公开可调用项：总数；当前显示：匹配数” (“Publicly callable entries: total; currently displayed: matching count”). Catalog searches do not execute network requests.

## Scenario 4
### Scenario Overview
Display zero results for a search with no matches
### Scenario Logic Steps
- 1. Enter search text in the public API call catalog that matches none of the actual titles or IDs.
- 2. Save the original search text as a string to search_query in catalog, with an empty string as the default, and retain the text in the input box.
- 3. Display “公开可调用项：1210；当前显示：0” (“Publicly callable entries: total; currently displayed: count”). Display no call buttons in the list and add no extra empty-state message.

## Scenario 5
### Scenario Overview
Restore all call entries when the search is cleared
### Scenario Logic Steps
- 1. Clear all text from the search box in a filtered public API call catalog.
- 2. Save an empty string to the search_query string in catalog; an empty string is also the default value for this key.
- 3. Immediately restore all actual call buttons and display the count as “公开可调用项：1210；当前显示：1210” (“Publicly callable entries: total; currently displayed: count”).

## Scenario 6
### Scenario Overview
Select a catalog entry to open call details
### Scenario Logic Steps
- 1. Click the button for the selected call entry in the public API call catalog. The source page is the public API call catalog, and the trigger is clicking that entry.
- 2. Pass the selected actual ID as api_id to the call details page, which displays the corresponding call title. Do not execute the call during navigation.

## Scenario 7
### Scenario Overview
Keep content readable when system edge insets change
### Scenario Logic Steps
- 1. After the public API call catalog is displayed, receive a change in the area obscured by system edges and add those insets to the content's original margins.
- 2. The title and description text support selection, the catalog list supports vertical scrolling, and content stays within the area unobscured by the system.

## Android code reference
- vpapp/src/main/kotlin/Activities.kt:29
- vpapp/src/main/kotlin/Activities.kt:36
- vpapp/src/main/kotlin/Activities.kt:49
- vpapp/src/main/kotlin/Activities.kt:59
- vpapp/src/main/kotlin/Activities.kt:64
- vpapp/src/main/kotlin/Activities.kt:16
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/BenchBindings0.kt:18
