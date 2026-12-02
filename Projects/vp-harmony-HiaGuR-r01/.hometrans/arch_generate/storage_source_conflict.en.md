[Chinese original](storage_source_conflict.md) · [English document index](../../../../DOCUMENTS.en.md)

inspection.json has storage_presence.preferences=false / preference_stores=[], but the active application source vpapp/src/main/kotlin/Activities.kt:29 defines SEARCH_QUERY="search_query"; :38 opens catalog; :39 reads the search text; :41 writes an empty string on first use; :70 updates the search text. The formal documentation records the actual source behavior; leave inspection unchanged and do not modify the tools or validation criteria.
