[Chinese original](%E7%9C%9F%E5%AE%9E%E5%85%AC%E5%BC%80%E7%9B%AE%E5%BD%95%E4%B8%8E%E4%BF%9D%E5%AD%98%E6%90%9C%E7%B4%A2-SPEC.md) · [English document index](../../../../../../../../../../DOCUMENTS.en.md)

# Real Public API Catalog and Saved Search SPEC

The catalog page serves as the launch entry point for the credential presentation test app, displaying the complete catalog of real public API calls, counts, and operating instructions. When users search by title or identifier, the page immediately updates the buttons and counts using actual matches and saves the original query; recreating the page restores the saved text. Each catalog button corresponds to one unique real capability and opens the call page with the same identifier. Normal back navigation preserves the existing list state, and browsing or searching does not execute public API calls in advance.

## Scenario 1
### Scenario Overview
Initialize the complete list when the catalog is first created
### Scenario Logic Steps
- 1. The user launches the app for the first time and enters the catalog page; search_query has not yet been saved in the local catalog.
- 2. Immediately initialize the text key search_query to an empty string. The page displays “EUDI OpenID4VP API 测试” (“EUDI API Test”), instructions for real public API calls and JSON input, and an explanation that previously generated object identifiers can be referenced in subsequent calls and that network requests occur only when the relevant public API call is clicked.
- 3. The search field placeholder is “搜索类型、方法或 API 编号” (“Search by type, method, or API identifier”). An empty search displays all 1210 items in the aggregate order of the 12 real binding groups. Each button displays the actual title first, followed by the unique identifier on a new line; the count reads “公开可调用项：1210；当前显示：1210” (“Publicly callable items; currently displayed”).
- 4. The user can scroll through the complete real catalog; items that have not yet been viewed are neither deleted nor replaced with placeholders.

## Scenario 2
### Scenario Overview
Read back the original query text when recreating the catalog
### Scenario Logic Steps
- 1. The user creates the catalog page again, and catalog already contains saved search_query text.
- 2. Read the text key search_query, defaulting to an empty string. Display the saved original text in the search field, place the cursor at the end, and filter the catalog using case-insensitive substring matching against actual titles or identifiers.
- 3. Preserve the original order of the complete catalog and display only buttons for actual matches. The count area displays the total 1210 and the actual match count separately; no item is executed automatically.

## Scenario 3
### Scenario Overview
Save search input and refresh matches immediately
### Scenario Logic Steps
- 1. The user enters search text on the catalog page, and actual titles or identifiers contain matches.
- 2. Write the text key search_query to catalog exactly as entered, with an empty string as the default and without trimming whitespace. Immediately clear the existing buttons and calculate actual matches using case-insensitive substring matching.
- 3. Display the actual titles and identifiers of matching buttons in the original catalog order, and update the counts to show the total 1210 and the actual number of matches for this search.

## Scenario 4
### Scenario Overview
Preserve the original query and zero items when there are no matches
### Scenario Logic Steps
- 1. The user enters search text on the catalog page, and neither actual titles nor identifiers match.
- 2. Write the text key search_query to catalog exactly as entered, defaulting to an empty string; immediately clear the catalog buttons and display “公开可调用项：1210；当前显示：0” (“Publicly callable items; currently displayed”).
- 3. The search field retains the original input without adding an empty-results message; the user can edit the text directly to continue searching.

## Scenario 5
### Scenario Overview
Restore the complete real catalog when the text is cleared
### Scenario Logic Steps
- 1. The user clears previously nonempty search text on the catalog page.
- 2. Save the text key search_query in catalog as an empty string, which is also the default. Empty text matches all real calls, immediately restoring the complete set of 1210 buttons.
- 3. The count reads “公开可调用项：1210；当前显示：1210” (“Publicly callable items; currently displayed”); each button retains its actual title, unique identifier, and original catalog order.

## Scenario 6
### Scenario Overview
Open the corresponding call by clicking a real catalog button
### Scenario Logic Steps
- 1. The user clicks a call button containing an actual title and unique identifier on the catalog page, opening the call page.
- 2. Pass the item's api_id text. The call page selects only the matching identifier and displays its actual title, signature, source location, and parameter types; it must not substitute a capability with another identifier.

## Scenario 7
### Scenario Overview
Preserve the existing catalog when returning from the call page
### Scenario Logic Steps
- 1. The user returns from the call page to a catalog page that still exists and has not been destroyed.
- 2. Preserve the existing search text, current buttons, and counts, without adding logic to reread preferences or trigger public API calls on return.

## Android code reference
- vpapp/src/main/AndroidManifest.xml:1
- vpapp/src/main/kotlin/Activities.kt:30
- vpapp/src/main/kotlin/Activities.kt:37
- vpapp/src/main/kotlin/Activities.kt:50
- vpapp/src/main/kotlin/Activities.kt:59
- vpapp/src/main/kotlin/Activities.kt:64
- vpapp/src/main/kotlin/Catalog.kt:2
- vpapp/src/main/kotlin/BenchBindings0.kt:13
- vpapp/src/main/kotlin/BenchBindings8.kt:14
