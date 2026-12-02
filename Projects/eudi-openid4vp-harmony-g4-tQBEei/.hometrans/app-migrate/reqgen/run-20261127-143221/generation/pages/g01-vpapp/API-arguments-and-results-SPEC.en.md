[Chinese original](%E5%85%AC%E5%BC%80%E8%B0%83%E7%94%A8%E5%8F%82%E6%95%B0%E4%B8%8E%E7%BB%93%E6%9E%9C-SPEC.md) · [English document index](../../../../../../../../../DOCUMENTS.en.md)

# Public API Call Parameters and Results SPEC

The call page receives the public item selected in the catalog, displays its call information and parameter types, and generates an editable JSON sample. Users can execute a real call, reuse object references produced in the current session, or provide a sample for a serializer item to view encoding and round-trip results. The page clearly displays the in-progress state, successful output, and dynamic failure details, and re-enables the run action when the call ends.

## Scenario 1
### Scenario Overview
Open a Valid Call Item from the Catalog
### Scenario Logic Steps
- 1. The user selects a public API call item in the catalog and enters the call page with the selected ID.
- 2. The page uses the ID to read the title, signature, source code location, and parameter definitions from the catalog, then displays the title, signature, source location text, and parameter names and types line by line.
- 3. The input area generates formatted JSON in parameter order: _receiver and _extension use objects containing $ref with the value @1; types ending with a question mark after trimming leading and trailing whitespace use null; types beginning with String use an empty string, those beginning with Boolean use false, those beginning with Int or Long use 1, those beginning with List, Set, or Collection use an empty array, and all others use an empty object; a button labeled “运行 ” (“Run ”) followed by the item title is displayed, and the result area is initially empty.

## Scenario 2
### Scenario Overview
Close the Call Page When the Selected ID Is Missing
### Scenario Logic Steps
- 1. If the call page is entered without the selected item ID, it closes immediately.

## Scenario 3
### Scenario Overview
Click Run to Enter the Calling State
### Scenario Logic Steps
- 1. After editing the current JSON parameters, the user clicks the run button; the button is immediately disabled, and the result area is replaced with “运行中…” (“Running…”).
- 2. The system parses the input as a JSON object and executes the real public API call corresponding to the current item, with a time limit of 30 seconds per execution; the run button cannot be clicked again while execution is in progress.

## Scenario 4
### Scenario Overview
Display a Reusable Result After a Successful Ordinary Call
### Scenario Logic Steps
- 1. The user submits a valid JSON object and runs the current item, and the call returns a non-null ordinary result.
- 2. The system first unwraps the call result; it assigns the successful value an incrementing @ID within the session, stores the mapping between the ID and the object, and combines the fully qualified runtime type name with the object's text to form the result; if converting the object to text fails, the fully qualified runtime type name is used.
- 3. The result area displays “调用完成” (“Call completed”), followed on a new line by the reference ID, runtime type, and result text; the run button is re-enabled.

## Scenario 5
### Scenario Overview
Display Null Text When the Call Returns Null
### Scenario Logic Steps
- 1. The user submits a valid JSON object and runs the current item, and the call returns null.
- 2. The result area displays “调用完成” (“Call completed”), followed by null on a new line; no reference ID is assigned to the null value, and the run button is re-enabled.

## Scenario 6
### Scenario Overview
Expand a Limited Number of Elements When the Call Returns a List
### Scenario Logic Steps
- 1. The user submits a valid JSON object and runs the current item, and the call returns a list.
- 2. The result area displays “调用完成” (“Call completed”) and the list's own reference, runtime type, and text, followed by at most the first 20 elements in their original order; each element displays an index starting at 0 and its recursively generated reference, type, and text, with null elements displayed as null; the run button is re-enabled.

## Scenario 7
### Scenario Overview
Expand Child Items When the Call Returns a Pair
### Scenario Logic Steps
- 1. The user submits a valid JSON object and runs the current item, and the call returns a pair.
- 2. The result area displays “调用完成” (“Call completed”) and the result's own reference, runtime type, and text, followed by the recursive results for first and second in order; each non-null child item is stored with a new reference, null child items are displayed as null, and the run button is re-enabled.

## Scenario 8
### Scenario Overview
View Encoding and Round-Trip Results After Providing a Serialization Sample
### Scenario Logic Steps
- 1. The user opens a serializer retrieval item, and the page displays instructions explaining that providing a json sample shows encoding and round-trip results, while an empty object retrieves a reference.
- 2. The user enters a sample in the json field of the JSON object and clicks Run; the system uses the serializer obtained through the item to decode the sample, then encodes it and decodes the encoded result again.
- 3. The result area displays “调用完成” (“Call completed”) and formatted JSON; the encoded field contains the first encoding result, and the roundTrip field contains the result of re-encoding after the second decoding; the run button is re-enabled.

## Scenario 9
### Scenario Overview
Retrieve an Object Reference When the Serialization Sample Is Omitted
### Scenario Logic Steps
- 1. The user opens a serializer retrieval item, enters a JSON object without a json field, and clicks Run.
- 2. The result area displays “调用完成” (“Call completed”) and the serializer object's incrementing reference ID, runtime type, and text; the reference can be used in subsequent calls, and the run button is re-enabled.

## Scenario 10
### Scenario Overview
Display a Parsing Failure When the Input Is Not a Valid Object
### Scenario Logic Steps
- 1. The user enters syntactically invalid JSON, empty text, or non-object JSON in the parameter input area and clicks Run.
- 2. The result area displays “调用失败：” (“Call failed:”) followed by the fully qualified name of the actual error type, then on a new line the underlying cause's message if available, otherwise the current error's message, and then on another new line at most the first 8 stack trace entries.
- 3. The run button is re-enabled, and the user's input remains in the editing area so it can be modified and run again.

## Scenario 11
### Scenario Overview
Display Error Details When a Call or Sample Conversion Fails
### Scenario Logic Steps
- 1. The user submits parsable parameters and clicks Run, but the selected call or the sample's decoding, encoding, or round-trip conversion does not complete successfully.
- 2. The result area displays “调用失败：” (“Call failed:”) followed by the fully qualified name of the actual error type, then on a new line the underlying cause's message if available, otherwise the current error's message, and then on another new line at most the first 8 stack trace entries.
- 3. The run button is re-enabled, and the user's input remains in the editing area so it can be modified and run again.

## Scenario 12
### Scenario Overview
Display Timeout Details When the Call Exceeds the Execution Time Limit
### Scenario Logic Steps
- 1. The user submits parameters and clicks Run, and the current execution exceeds the 30-second limit.
- 2. The system terminates this execution, and the result area displays “调用失败：” (“Call failed:”) followed by the fully qualified name of the actual timeout error type, then on a new line the underlying cause's message or the current message, and then on another new line at most the first 8 stack trace entries.
- 3. The run button is re-enabled, and the user's input remains in the editing area so it can be run again.

## Scenario 13
### Scenario Overview
Execute a Call Using a Previously Generated Reference
### Scenario Logic Steps
- 1. The user enters a session object ID obtained from a previous call in the parameter object's $ref field and clicks Run.
- 2. The system resolves $ref first, retrieves the existing object corresponding to that ID, and checks that the object satisfies the type required by the current parameter.
- 3. If the reference is valid and the type is compatible, the object is used to execute the selected call; the result area displays “调用完成” (“Call completed”) and this call's result, and the run button is re-enabled.

## Scenario 14
### Scenario Overview
Display a Failure When a Reference Is Missing or Its Type Is Incompatible
### Scenario Logic Steps
- 1. The user enters a nonexistent session ID or the ID of an object with an incompatible type in the parameter object's $ref field and clicks Run.
- 2. The system terminates the call while retrieving the reference and checking the parameter type; the result area displays “调用失败：” (“Call failed:”) followed by the actual error type, the underlying cause's message or the current message, and at most the first 8 stack trace entries.
- 3. The run button is re-enabled, and the user's input remains in the editing area so the reference can be modified and the call run again.

## Scenario 15
### Scenario Overview
Call Using Complex Object Fields and Optional Defaults
### Scenario Logic Steps
- 1. The user fills in complex object fields in the parameters and clicks Run; the page explains that complex parameters support constructor fields, a concrete type specified by $type, or an existing object reference, and that omitted optional constructor parameters use library defaults.
- 2. The system interprets fields recursively: missing or null values for nullable types become null; strings default to empty, characters to a, booleans to false, and integers and decimals to 1; URI and URL default to https://issuer.example, durations to PT5M, instants to the current instant, clocks to the current UTC clock, and byte arrays to empty; the signature algorithm defaults to ES256, the encryption algorithm to ECDH-ES, and the encryption method to A256GCM.
- 3. Lists and sets are converted recursively according to their element types, with duplicates removed from sets; map keys and values are converted separately, and pair input uses an array containing two elements; enums are matched exactly by name, falling back to the first entry if no match is found; when $type specifies a registered, compatible concrete type, the remaining fields are converted, while singletons use the existing instance directly; ordinary complex objects use the public constructor with the fewest required parameters, and omitted optional fields use library defaults; nesting depth must be less than 16, and success displays “调用完成” (“Call completed”) and the result.

## Scenario 16
### Scenario Overview
Cancel In-Progress Work When the Call Page Is Destroyed
### Scenario Logic Steps
- 1. The user exits and destroys the current call page before the call completes.
- 2. The system cancels the current page's execution task; cancellation does not display call failure details on the page that has already closed.

## Scenario 17
### Scenario Overview
Match the Full URL After Configuring Mock Responses
### Scenario Logic Steps
- 1. The user supplies an object containing responses for the HTTP client parameter and clicks Run for the selected item.
- 2. When this call needs to make a request, the full request URL is used as the key in responses to retrieve the corresponding object; the text body is read as the response body, defaulting to {}; the integer status is read as the status, defaulting to 200; the response content type is application/json.
- 3. The call continues using the mock response; upon completion, the result area displays “调用完成” (“Call completed”) and this call's result, and the run button is re-enabled.

## Scenario 18
### Scenario Overview
Use the Real Network When Mock Responses Are Not Configured
### Scenario Logic Steps
- 1. The user omits responses from the HTTP client parameter and clicks Run for an item that requires network access.
- 2. This call uses a real network client, and JSON decoding ignores unknown fields; network access occurs only when the selected item actually executes a request. On completion, “调用完成” (“Call complete”) and the current result are displayed, and the Run button is enabled again.

## Android code reference
- vpapp/src/main/kotlin/Activities.kt:59
- vpapp/src/main/kotlin/Activities.kt:65
- vpapp/src/main/kotlin/Activities.kt:95
- vpapp/src/main/kotlin/Activities.kt:119
- vpapp/src/main/kotlin/Runtime.kt:28
- vpapp/src/main/kotlin/Runtime.kt:56
- vpapp/src/main/kotlin/Runtime.kt:88
- vpapp/src/main/kotlin/Runtime.kt:136
- vpapp/src/main/kotlin/Catalog.kt:2
