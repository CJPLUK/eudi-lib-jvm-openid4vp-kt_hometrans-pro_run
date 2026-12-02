import { Inputs, InputDecoder, RuntimeType, PublicTypeRegistry, RuntimeAddress } from './InvocationRuntime.ts';
import type { RuntimeValue, RuntimeObject } from './InvocationRuntime.ts';
import { Format, QueryId, ClaimId, TrustedAuthorityType, TrustedAuthority, ClaimSet, ClaimsQuery, DCQLMetaSdJwtVcExtensions, MsoMdocDocType, DCQLMetaMsoMdocExtensions, CredentialQuery, Credentials, CredentialQueryIds, CredentialSetQuery, CredentialSets, DCQL, ClaimPath, ClaimPathElement, ArrayElement, AllArrayElements, Claim, QuerySerializer } from './presentation.ts';

export class QueryCompanion {
  readonly name: string;
  private static values: Map<string, QueryCompanion> = new Map<string, QueryCompanion>();
  private constructor(name: string) { this.name = name; }
  static forType(name: string): QueryCompanion { let value = QueryCompanion.values.get(name); if (value === undefined) { value = new QueryCompanion(name); QueryCompanion.values.set(name, value); } return value; }
  toString(): string { return this.name + ".Companion"; }
}
export class QueryBindings {
  static invoke(id: number, i: Inputs): RuntimeValue | undefined {
    switch (id) {
      case 412: return new Format((i.value("String", "value") as string));
      case 413: return (i.value("Format", "_receiver") as Format).value;
      case 414: return (i.value("Format", "_receiver") as Format).toString();
      case 415: return QueryCompanion.forType("Format");
      case 416: return Format.MsoMdoc;
      case 417: return Format.SdJwtVc;
      case 418: return Format.W3CJwtVcJson;
      case 630: return new ClaimPath((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement>", "value") as ClaimPathElement[]));
      case 631: return (i.value("ClaimPath", "_receiver") as ClaimPath).value;
      case 632: return (i.value("ClaimPath", "_receiver") as ClaimPath).toString();
      case 633: return (i.value("ClaimPath", "_receiver") as ClaimPath).plus((i.value("ClaimPathElement", "other") as ClaimPathElement));
      case 634: return (i.value("ClaimPath", "_receiver") as ClaimPath).plus((i.value("ClaimPath", "other") as ClaimPath));
      case 635: return (i.value("ClaimPath", "_receiver") as ClaimPath).contains((i.value("ClaimPath", "that") as ClaimPath));
      case 636: return (i.value("ClaimPath", "_receiver") as ClaimPath).allArrayElements();
      case 637: return (i.value("ClaimPath", "_receiver") as ClaimPath).arrayElement((i.value("Int", "i") as number));
      case 638: return (i.value("ClaimPath", "_receiver") as ClaimPath).claim((i.value("String", "name") as string));
      case 639: return (i.value("ClaimPath", "_receiver") as ClaimPath).parent();
      case 640: return (i.value("ClaimPath", "_receiver") as ClaimPath).head();
      case 641: return (i.value("ClaimPath", "_receiver") as ClaimPath).tail();
      case 642: return (i.value("ClaimPath", "_receiver") as ClaimPath).component1();
      case 643: return (i.value("ClaimPath", "_receiver") as ClaimPath).component2();
      case 644: return QueryCompanion.forType("ClaimPath");
      case 645: return ClaimPath.claim((i.value("String", "name") as string));
      case 646: return AllArrayElements.instance;
      case 647: return AllArrayElements.instance.toString();
      case 648: return new ArrayElement((i.value("Int", "index") as number));
      case 649: return (i.value("ClaimPathElement.ArrayElement", "_receiver") as ArrayElement).index;
      case 650: return (i.value("ClaimPathElement.ArrayElement", "_receiver") as ArrayElement).toString();
      case 651: return new Claim((i.value("String", "name") as string));
      case 652: return (i.value("ClaimPathElement.Claim", "_receiver") as Claim).name;
      case 653: return (i.value("ClaimPathElement.Claim", "_receiver") as Claim).toString();
      case 654: return (i.value("ClaimPathElement", "_receiver") as ClaimPathElement).contains((i.value("ClaimPathElement", "that") as ClaimPathElement));
      case 655: { const value = i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement", "_extension") as ClaimPathElement; const callback = value instanceof AllArrayElements ? "ifAllArrayElements" : value instanceof ArrayElement ? "ifArrayElement" : "ifClaim"; return i.invokeCallback("String", callback); }
      case 656: return new QuerySerializer("ClaimPath");
      case 657: return new QuerySerializer("ClaimPath").descriptor;
      case 660: return new DCQL((i.value("eu.europa.ec.eudi.openid4vp.dcql.Credentials", "credentials") as Credentials), (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialSets?", "credentialSets") as CredentialSets | null));
      case 661: return (i.value("DCQL", "_receiver") as DCQL).credentials;
      case 662: return (i.value("DCQL", "_receiver") as DCQL).credentialSets;
      case 663: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQL", "_receiver") as DCQL); return new DCQL((i.value("eu.europa.ec.eudi.openid4vp.dcql.Credentials", "credentials") as Credentials), (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialSets?", "credentialSets") as CredentialSets | null)); }
      case 664: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQL", "_receiver") as DCQL).credentials;
      case 665: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQL", "_receiver") as DCQL).credentialSets;
      case 666: return new Credentials((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery>", "value") as CredentialQuery[]));
      case 667: return (i.value("Credentials", "_receiver") as Credentials).value;
      case 668: return (i.value("Credentials", "_receiver") as Credentials).ids;
      case 669: return (i.value("Credentials", "_receiver") as Credentials).toString();
      case 670: return QueryCompanion.forType("Credentials");
      case 671: return new Credentials(i.values("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "value") as CredentialQuery[]);
      case 672: return new CredentialSets((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery>", "value") as CredentialSetQuery[]));
      case 673: return (i.value("CredentialSets", "_receiver") as CredentialSets).value;
      case 674: return (i.value("CredentialSets", "_receiver") as CredentialSets).ensureKnownIds((i.value("Credentials", "credentials") as Credentials));
      case 675: return (i.value("CredentialSets", "_receiver") as CredentialSets).toString();
      case 676: return QueryCompanion.forType("CredentialSets");
      case 677: return new CredentialSets(i.values("eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery", "value") as CredentialSetQuery[]);
      case 678: return new TrustedAuthorityType((i.value("String", "value") as string));
      case 679: return (i.value("TrustedAuthorityType", "_receiver") as TrustedAuthorityType).value;
      case 680: return (i.value("TrustedAuthorityType", "_receiver") as TrustedAuthorityType).toString();
      case 681: return QueryCompanion.forType("TrustedAuthorityType");
      case 682: return TrustedAuthorityType.AuthorityKeyIdentifier;
      case 683: return TrustedAuthorityType.TrustedList;
      case 684: return TrustedAuthorityType.OpenIdFederation;
      case 685: return new TrustedAuthority((i.value("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthorityType", "type") as TrustedAuthorityType), (i.value("List<String>", "values") as string[]));
      case 686: return (i.value("TrustedAuthority", "_receiver") as TrustedAuthority).type;
      case 687: return (i.value("TrustedAuthority", "_receiver") as TrustedAuthority).values;
      case 688: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority", "_receiver") as TrustedAuthority); return new TrustedAuthority((i.value("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthorityType", "type") as TrustedAuthorityType), (i.value("List<String>", "values") as string[])); }
      case 689: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority", "_receiver") as TrustedAuthority).type;
      case 690: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority", "_receiver") as TrustedAuthority).values;
      case 691: return QueryCompanion.forType("TrustedAuthority");
      case 692: return TrustedAuthority.authorityKeyIdentifiers((i.value("List<String>", "values") as string[]));
      case 693: return TrustedAuthority.trustedLists((i.value("List<URL>", "values") as RuntimeAddress[]).map((value: RuntimeAddress) => value.toString()));
      case 694: return TrustedAuthority.federatedEntities((i.value("List<URL>", "values") as RuntimeAddress[]).map((value: RuntimeAddress) => value.toString()));
      case 695: return new QueryId((i.value("String", "value") as string));
      case 696: return (i.value("QueryId", "_receiver") as QueryId).value;
      case 697: return (i.value("QueryId", "_receiver") as QueryId).toString();
      case 698: return new CredentialQuery((i.value("eu.europa.ec.eudi.openid4vp.dcql.QueryId", "id") as QueryId), (i.value("Format", "format") as Format), (i.value("JsonObject", "meta") as Record<string, Object | null>), (i.value("Boolean?", "multiple") as boolean | null), (i.value("List<eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority>?", "trustedAuthorities") as TrustedAuthority[] | null), (i.value("Boolean?", "requireCryptographicHolderBinding") as boolean | null), (i.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery>?", "claims") as ClaimsQuery[] | null), (i.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimSet>?", "claimSets") as ClaimSet[] | null));
      case 699: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).id;
      case 700: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).format;
      case 701: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).meta;
      case 702: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).multiple;
      case 703: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).trustedAuthorities;
      case 704: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).requireCryptographicHolderBinding;
      case 705: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).claims;
      case 706: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).claimSets;
      case 707: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery); return new CredentialQuery((i.value("eu.europa.ec.eudi.openid4vp.dcql.QueryId", "id") as QueryId), (i.value("Format", "format") as Format), (i.value("JsonObject", "meta") as Record<string, Object | null>), (i.value("Boolean?", "multiple") as boolean | null), (i.value("List<eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority>?", "trustedAuthorities") as TrustedAuthority[] | null), (i.value("Boolean?", "requireCryptographicHolderBinding") as boolean | null), (i.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery>?", "claims") as ClaimsQuery[] | null), (i.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimSet>?", "claimSets") as ClaimSet[] | null)); }
      case 708: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).id;
      case 709: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).format;
      case 710: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).meta;
      case 711: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).multiple;
      case 712: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).trustedAuthorities;
      case 713: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).requireCryptographicHolderBinding;
      case 714: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).claims;
      case 715: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", "_receiver") as CredentialQuery).claimSets;
      case 716: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).multipleOrDefault;
      case 717: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).requireCryptographicHolderBindingOrDefault;
      case 718: return QueryCompanion.forType("CredentialQuery");
      case 719: return CredentialQuery.sdJwtVc((i.value("QueryId", "id") as QueryId), (i.value("DCQLMetaSdJwtVcExtensions", "sdJwtVcMeta") as DCQLMetaSdJwtVcExtensions), (i.value("Boolean?", "multiple") as boolean | null), (i.value("List<TrustedAuthority>?", "trustedAuthorities") as TrustedAuthority[] | null), (i.value("Boolean?", "requireCryptographicHolderBinding") as boolean | null), (i.value("List<ClaimsQuery>?", "claims") as ClaimsQuery[] | null), (i.value("List<ClaimSet>?", "claimSets") as ClaimSet[] | null));
      case 720: return CredentialQuery.mdoc((i.value("QueryId", "id") as QueryId), (i.value("DCQLMetaMsoMdocExtensions", "msoMdocMeta") as DCQLMetaMsoMdocExtensions), (i.value("Boolean?", "multiple") as boolean | null), (i.value("List<TrustedAuthority>?", "trustedAuthorities") as TrustedAuthority[] | null), (i.value("Boolean?", "requireCryptographicHolderBinding") as boolean | null), (i.value("List<ClaimsQuery>?", "claims") as ClaimsQuery[] | null), (i.value("List<ClaimSet>?", "claimSets") as ClaimSet[] | null));
      case 721: return new ClaimSet((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimId>", "value") as ClaimId[]));
      case 722: return (i.value("ClaimSet", "_receiver") as ClaimSet).value;
      case 723: { (i.value("ClaimSet", "_receiver") as ClaimSet).ensureKnownClaimIds((i.value("List<ClaimId>", "claimIds") as ClaimId[])); return null; }
      case 724: return (i.value("ClaimSet", "_receiver") as ClaimSet).toString();
      case 725: return QueryCompanion.forType("ClaimSet");
      case 726: return (i.value("CredentialQuery", "_extension") as CredentialQuery).metaMsoMdoc;
      case 727: return (i.value("CredentialQuery", "_extension") as CredentialQuery).metaSdJwtVc;
      case 728: return new CredentialSetQuery((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds>", "options") as CredentialQueryIds[]), (i.value("Boolean?", "required") as boolean | null));
      case 729: return (i.value("CredentialSetQuery", "_receiver") as CredentialSetQuery).options;
      case 730: return (i.value("CredentialSetQuery", "_receiver") as CredentialSetQuery).required;
      case 731: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery", "_receiver") as CredentialSetQuery); return new CredentialSetQuery((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds>", "options") as CredentialQueryIds[]), (i.value("Boolean?", "required") as boolean | null)); }
      case 732: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery", "_receiver") as CredentialSetQuery).options;
      case 733: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery", "_receiver") as CredentialSetQuery).required;
      case 734: return (i.value("CredentialSetQuery", "_receiver") as CredentialSetQuery).requiredOrDefault;
      case 735: return QueryCompanion.forType("CredentialSetQuery");
      case 736: return new CredentialQueryIds((i.value("List<eu.europa.ec.eudi.openid4vp.dcql.QueryId>", "value") as QueryId[]));
      case 737: return (i.value("CredentialQueryIds", "_receiver") as CredentialQueryIds).value;
      case 738: return (i.value("CredentialQueryIds", "_receiver") as CredentialQueryIds).unknownIds((i.value("Credentials", "credentials") as Credentials));
      case 739: return (i.value("CredentialQueryIds", "_receiver") as CredentialQueryIds).toString();
      case 740: return QueryCompanion.forType("CredentialQueryIds");
      case 741: return new CredentialQueryIds(i.value("List<eu.europa.ec.eudi.openid4vp.dcql.QueryId>", "_extension") as QueryId[]) && null;
      case 742: return new ClaimId((i.value("String", "value") as string));
      case 743: return (i.value("ClaimId", "_receiver") as ClaimId).value;
      case 744: return (i.value("ClaimId", "_receiver") as ClaimId).toString();
      case 745: return new ClaimsQuery((i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimId?", "id") as ClaimId | null), (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimPath", "path") as ClaimPath), (i.value("JsonArray?", "values") as (Object | null)[] | null), (i.value("Boolean?", "intentToRetain") as boolean | null));
      case 746: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).id;
      case 747: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).path;
      case 748: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).values;
      case 749: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).intentToRetain;
      case 750: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery", "_receiver") as ClaimsQuery); return new ClaimsQuery((i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimId?", "id") as ClaimId | null), (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimPath", "path") as ClaimPath), (i.value("JsonArray?", "values") as (Object | null)[] | null), (i.value("Boolean?", "intentToRetain") as boolean | null)); }
      case 751: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery", "_receiver") as ClaimsQuery).id;
      case 752: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery", "_receiver") as ClaimsQuery).path;
      case 753: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery", "_receiver") as ClaimsQuery).values;
      case 754: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery", "_receiver") as ClaimsQuery).intentToRetain;
      case 755: return QueryCompanion.forType("ClaimsQuery");
      case 756: return ClaimsQuery.sdJwtVc((i.value("ClaimId?", "id") as ClaimId | null), (i.value("ClaimPath", "path") as ClaimPath), (i.value("JsonArray?", "values") as (Object | null)[] | null));
      case 757: return ClaimsQuery.mdoc((i.value("ClaimId?", "id") as ClaimId | null), (i.value("ClaimPath", "path") as ClaimPath), (i.value("JsonArray?", "values") as (Object | null)[] | null), (i.value("Boolean?", "intentToRetain") as boolean | null));
      case 758: return ClaimsQuery.mdocNamed((i.value("ClaimId?", "id") as ClaimId | null), (i.value("String", "namespace") as string), (i.value("String", "claimName") as string), (i.value("JsonArray?", "values") as (Object | null)[] | null), (i.value("Boolean?", "intentToRetain") as boolean | null));
      case 759: { ClaimsQuery.ensureMsoMdoc((i.value("ClaimsQuery", "claimsQuery") as ClaimsQuery)); return null; }
      case 760: { ClaimsQuery.ensureNotMsoMdoc((i.value("ClaimsQuery", "claimsQuery") as ClaimsQuery)); return null; }
      case 761: { const values = i.value("JsonArray", "_extension") as (string | number | boolean)[]; new ClaimsQuery(null, ClaimPath.claim("validation"), values); return null; }
      case 762: return new DCQLMetaSdJwtVcExtensions((i.value("List<String>", "vctValues") as string[]));
      case 763: return (i.value("DCQLMetaSdJwtVcExtensions", "_receiver") as DCQLMetaSdJwtVcExtensions).vctValues;
      case 764: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQLMetaSdJwtVcExtensions", "_receiver") as DCQLMetaSdJwtVcExtensions); return new DCQLMetaSdJwtVcExtensions((i.value("List<String>", "vctValues") as string[])); }
      case 765: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQLMetaSdJwtVcExtensions", "_receiver") as DCQLMetaSdJwtVcExtensions).vctValues;
      case 766: return new MsoMdocDocType((i.value("String", "value") as string));
      case 767: return (i.value("MsoMdocDocType", "_receiver") as MsoMdocDocType).value;
      case 768: return (i.value("MsoMdocDocType", "_receiver") as MsoMdocDocType).toString();
      case 769: return new DCQLMetaMsoMdocExtensions((i.value("eu.europa.ec.eudi.openid4vp.dcql.MsoMdocDocType", "doctypeValue") as MsoMdocDocType));
      case 770: return (i.value("DCQLMetaMsoMdocExtensions", "_receiver") as DCQLMetaMsoMdocExtensions).doctypeValue;
      case 771: { (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQLMetaMsoMdocExtensions", "_receiver") as DCQLMetaMsoMdocExtensions); return new DCQLMetaMsoMdocExtensions((i.value("eu.europa.ec.eudi.openid4vp.dcql.MsoMdocDocType", "doctypeValue") as MsoMdocDocType)); }
      case 772: return (i.value("eu.europa.ec.eudi.openid4vp.dcql.DCQLMetaMsoMdocExtensions", "_receiver") as DCQLMetaMsoMdocExtensions).doctypeValue;
      case 773: return (i.value("MsoMdocClaimsQueryExtension", "_receiver") as MsoMdocClaimsQueryExtension).intentToRetain;
      case 810: return (i.value("Format", "_receiver") as Format).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 811: return (i.value("Format", "_receiver") as Format).hashCode();
      case 867: return new QuerySerializer("Format");
      case 902: return QueryCompanion.forType("QueryId");
      case 903: return new QuerySerializer("QueryId");
      case 904: return (i.value("ClaimPath", "_receiver") as ClaimPath).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 905: return (i.value("ClaimPath", "_receiver") as ClaimPath).hashCode();
      case 906: return new QuerySerializer("TrustedAuthorityType");
      case 907: return (i.value("DCQL", "_receiver") as DCQL).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 908: return (i.value("DCQL", "_receiver") as DCQL).hashCode();
      case 909: return (i.value("DCQL", "_receiver") as DCQL).toString();
      case 910: return new QuerySerializer("TrustedAuthority");
      case 911: return new QuerySerializer("CredentialQuery");
      case 912: return (i.value("CredentialSets", "_receiver") as CredentialSets).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 913: return (i.value("CredentialSets", "_receiver") as CredentialSets).hashCode();
      case 914: return (i.value("ClaimId", "_receiver") as ClaimId).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 915: return (i.value("ClaimId", "_receiver") as ClaimId).hashCode();
      case 916: return (i.value("CredentialSetQuery", "_receiver") as CredentialSetQuery).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 917: return (i.value("CredentialSetQuery", "_receiver") as CredentialSetQuery).hashCode();
      case 918: return (i.value("CredentialSetQuery", "_receiver") as CredentialSetQuery).toString();
      case 919: return (i.value("ClaimPathElement.Claim", "_receiver") as Claim).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 920: return (i.value("ClaimPathElement.Claim", "_receiver") as Claim).hashCode();
      case 921: return (i.value("MsoMdocDocType", "_receiver") as MsoMdocDocType).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 922: return (i.value("MsoMdocDocType", "_receiver") as MsoMdocDocType).hashCode();
      case 923: return QueryCompanion.forType("DCQLMetaMsoMdocExtensions");
      case 924: return new QuerySerializer("DCQLMetaMsoMdocExtensions");
      case 925: return new QuerySerializer("Credentials");
      case 926: return new QuerySerializer("CredentialSetQuery");
      case 927: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 928: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).hashCode();
      case 929: return (i.value("ClaimsQuery", "_receiver") as ClaimsQuery).toString();
      case 930: return new QuerySerializer("ClaimSet");
      case 931: return (i.value("CredentialQueryIds", "_receiver") as CredentialQueryIds).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 932: return (i.value("CredentialQueryIds", "_receiver") as CredentialQueryIds).hashCode();
      case 933: return (i.value("TrustedAuthority", "_receiver") as TrustedAuthority).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 934: return (i.value("TrustedAuthority", "_receiver") as TrustedAuthority).hashCode();
      case 935: return (i.value("TrustedAuthority", "_receiver") as TrustedAuthority).toString();
      case 936: return AllArrayElements.instance.equals((i.value("kotlin.Any?", "other") as Object | null));
      case 937: return AllArrayElements.instance.hashCode();
      case 938: return QueryCompanion.forType("ClaimId");
      case 939: return new QuerySerializer("ClaimId");
      case 940: return (i.value("ClaimPathElement.ArrayElement", "_receiver") as ArrayElement).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 941: return (i.value("ClaimPathElement.ArrayElement", "_receiver") as ArrayElement).hashCode();
      case 942: return new QuerySerializer("ClaimsQuery");
      case 943: return QueryCompanion.forType("DCQLMetaSdJwtVcExtensions");
      case 944: return new QuerySerializer("DCQLMetaSdJwtVcExtensions");
      case 945: return new QuerySerializer("ClaimPath");
      case 946: return QueryCompanion.forType("DCQL");
      case 947: return new QuerySerializer("DCQL");
      case 948: return (i.value("ClaimSet", "_receiver") as ClaimSet).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 949: return (i.value("ClaimSet", "_receiver") as ClaimSet).hashCode();
      case 950: return (i.value("DCQLMetaSdJwtVcExtensions", "_receiver") as DCQLMetaSdJwtVcExtensions).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 951: return (i.value("DCQLMetaSdJwtVcExtensions", "_receiver") as DCQLMetaSdJwtVcExtensions).hashCode();
      case 952: return (i.value("DCQLMetaSdJwtVcExtensions", "_receiver") as DCQLMetaSdJwtVcExtensions).toString();
      case 953: return (i.value("DCQLMetaMsoMdocExtensions", "_receiver") as DCQLMetaMsoMdocExtensions).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 954: return (i.value("DCQLMetaMsoMdocExtensions", "_receiver") as DCQLMetaMsoMdocExtensions).hashCode();
      case 955: return (i.value("DCQLMetaMsoMdocExtensions", "_receiver") as DCQLMetaMsoMdocExtensions).toString();
      case 956: return (i.value("QueryId", "_receiver") as QueryId).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 957: return (i.value("QueryId", "_receiver") as QueryId).hashCode();
      case 958: return (i.value("TrustedAuthorityType", "_receiver") as TrustedAuthorityType).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 959: return (i.value("TrustedAuthorityType", "_receiver") as TrustedAuthorityType).hashCode();
      case 960: return QueryCompanion.forType("MsoMdocDocType");
      case 961: return new QuerySerializer("MsoMdocDocType");
      case 962: return new QuerySerializer("CredentialSets");
      case 963: return new QuerySerializer("CredentialQueryIds");
      case 964: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 965: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).hashCode();
      case 966: return (i.value("CredentialQuery", "_receiver") as CredentialQuery).toString();
      case 967: return (i.value("Credentials", "_receiver") as Credentials).equals((i.value("kotlin.Any?", "other") as Object | null));
      case 968: return (i.value("Credentials", "_receiver") as Credentials).hashCode();
      default: return undefined;
    }
  }
  static register(registry: PublicTypeRegistry): void {
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.Format", [], (value: Object) => value instanceof Format, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new Format((nested.value("String", "value") as string)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimPath", [], (value: Object) => value instanceof ClaimPath, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new ClaimPath((nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement>", "value") as ClaimPathElement[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement.ArrayElement", ["eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement"], (value: Object) => value instanceof ArrayElement, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new ArrayElement((nested.value("Int", "index") as number)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement.Claim", ["eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement"], (value: Object) => value instanceof Claim, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new Claim((nested.value("String", "name") as string)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.DCQL", [], (value: Object) => value instanceof DCQL, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new DCQL((nested.value("eu.europa.ec.eudi.openid4vp.dcql.Credentials", "credentials") as Credentials), (nested.value("eu.europa.ec.eudi.openid4vp.dcql.CredentialSets?", "credentialSets") as CredentialSets | null)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.Credentials", [], (value: Object) => value instanceof Credentials, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new Credentials((nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery>", "value") as CredentialQuery[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.CredentialSets", [], (value: Object) => value instanceof CredentialSets, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new CredentialSets((nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery>", "value") as CredentialSetQuery[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthorityType", [], (value: Object) => value instanceof TrustedAuthorityType, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new TrustedAuthorityType((nested.value("String", "value") as string)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority", [], (value: Object) => value instanceof TrustedAuthority, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new TrustedAuthority((nested.value("eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthorityType", "type") as TrustedAuthorityType), (nested.value("List<String>", "values") as string[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.QueryId", [], (value: Object) => value instanceof QueryId, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new QueryId((nested.value("String", "value") as string)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.CredentialQuery", [], (value: Object) => value instanceof CredentialQuery, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new CredentialQuery((nested.value("eu.europa.ec.eudi.openid4vp.dcql.QueryId", "id") as QueryId), (nested.value("Format", "format") as Format), (nested.value("JsonObject", "meta") as Record<string, Object | null>), (nested.value("Boolean?", "multiple") as boolean | null), (nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.TrustedAuthority>?", "trustedAuthorities") as TrustedAuthority[] | null), (nested.value("Boolean?", "requireCryptographicHolderBinding") as boolean | null), (nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery>?", "claims") as ClaimsQuery[] | null), (nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimSet>?", "claimSets") as ClaimSet[] | null)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimSet", [], (value: Object) => value instanceof ClaimSet, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new ClaimSet((nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.ClaimId>", "value") as ClaimId[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.CredentialSetQuery", [], (value: Object) => value instanceof CredentialSetQuery, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new CredentialSetQuery((nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds>", "options") as CredentialQueryIds[]), (nested.value("Boolean?", "required") as boolean | null)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.CredentialQueryIds", [], (value: Object) => value instanceof CredentialQueryIds, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new CredentialQueryIds((nested.value("List<eu.europa.ec.eudi.openid4vp.dcql.QueryId>", "value") as QueryId[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimId", [], (value: Object) => value instanceof ClaimId, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new ClaimId((nested.value("String", "value") as string)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimsQuery", [], (value: Object) => value instanceof ClaimsQuery, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new ClaimsQuery((nested.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimId?", "id") as ClaimId | null), (nested.value("eu.europa.ec.eudi.openid4vp.dcql.ClaimPath", "path") as ClaimPath), (nested.value("JsonArray?", "values") as (Object | null)[] | null), (nested.value("Boolean?", "intentToRetain") as boolean | null)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.DCQLMetaSdJwtVcExtensions", [], (value: Object) => value instanceof DCQLMetaSdJwtVcExtensions, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new DCQLMetaSdJwtVcExtensions((nested.value("List<String>", "vctValues") as string[])); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.MsoMdocDocType", [], (value: Object) => value instanceof MsoMdocDocType, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new MsoMdocDocType((nested.value("String", "value") as string)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.DCQLMetaMsoMdocExtensions", [], (value: Object) => value instanceof DCQLMetaMsoMdocExtensions, (fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) => { const nested = new NestedInputs(fields, decoder, label, depth); return new DCQLMetaMsoMdocExtensions((nested.value("eu.europa.ec.eudi.openid4vp.dcql.MsoMdocDocType", "doctypeValue") as MsoMdocDocType)); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement", [], (value: Object) => value instanceof ClaimPathElement, (_fields: RuntimeObject) => { throw new Error("ClaimPathElement is an interface; supply a concrete $type or object reference"); }));
    registry.add(new RuntimeType("eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement.AllArrayElements", ["eu.europa.ec.eudi.openid4vp.dcql.ClaimPathElement"], (value: Object) => value instanceof AllArrayElements, () => AllArrayElements.instance, AllArrayElements.instance));
  }
}
class NestedInputs {
  private fields: RuntimeObject; private decoder: InputDecoder; private label: string; private depth: number;
  constructor(fields: RuntimeObject, decoder: InputDecoder, label: string, depth: number) { this.fields = fields; this.decoder = decoder; this.label = label; this.depth = depth; }
  value(type: string, name: string): RuntimeValue { return this.decoder.decode(type, this.fields[name], this.label + "." + name, this.depth + 1); }
}
