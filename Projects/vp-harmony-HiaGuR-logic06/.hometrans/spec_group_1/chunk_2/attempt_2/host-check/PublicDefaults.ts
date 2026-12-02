import { PublicValue } from './PublicValues.ts';
import { PublicPlatform } from './PublicPlatform.ts';

export class PublicDefaults {
  static object(type: string, fields: Map<string,PublicValue> = new Map<string,PublicValue>()): PublicValue {
    const value = new PublicValue(type); value.fields = fields; return value;
  }
  static make(type: string, field: string): PublicValue {
    if (field === 'clock') { return PublicPlatform.convert('Clock',PublicValue.nil()) ?? PublicValue.nil(); }
    if (field === 'clockSkew') { return PublicPlatform.convert('Duration',PublicValue.primitive('PT15S')) ?? PublicValue.nil(); }
    if (field === 'issuer') { return PublicPlatform.wrapped('Issuer',PublicValue.primitive('https://self-issued.me/v2')); }
    if (['knownDCQLQueriesPerScope','clients'].includes(field)) { return new PublicValue('Map','map'); }
    if (['supportedTransactionDataTypes','policyViolationWarnings','warnings'].includes(field)) { return PublicValue.array([]); }
    if (field === 'errorDispatchPolicy') { return PublicDefaults.enumeration('ErrorDispatchPolicy','OnlyAuthenticatedClients'); }
    if (field === 'responseEncryptionConfiguration') { return PublicDefaults.object('ResponseEncryptionConfiguration.NotSupported'); }
    if (field === 'signedRequestConfiguration') { return PublicDefaults.signed(); }
    if (field === 'supportedRequestUriMethods') { return PublicDefaults.methods(); }
    if (field === 'multiSignedRequestsPolicy') { return PublicDefaults.object('MultiSignedRequestsPolicy.NotSupported'); }
    if (field === 'jarEncryption') { return PublicDefaults.object('EncryptionRequirement.NotRequired'); }
    if (field === 'useWalletNonce') { return PublicDefaults.object('NonceOption.Use',new Map<string,PublicValue>([['byteLength',PublicValue.primitive(32)]])); }
    if (field === 'byteLength') { return PublicValue.primitive(32); }
    if (field === 'includeWalletMetadata' || field === 'requestObjectAudienceCheckEnabled') { return PublicValue.primitive(true); }
    return PublicValue.nil();
  }
  static enumeration(type: string, name: string): PublicValue {
    const value = new PublicValue(type,'enum'); value.fields.set('name',PublicValue.primitive(name)); return value;
  }
  static methods(): PublicValue {
    const post = PublicDefaults.object('SupportedRequestUriMethods.Post');
    ['includeWalletMetadata','jarEncryption','useWalletNonce','issuer'].forEach((key: string) => post.fields.set(key,PublicDefaults.make('SupportedRequestUriMethods.Post',key)));
    return PublicDefaults.object('SupportedRequestUriMethods.Both',new Map<string,PublicValue>([['post',post]]));
  }
  static signed(): PublicValue {
    const value = PublicDefaults.object('SignedRequestConfiguration');
    value.fields.set('supportedAlgorithms',PublicValue.array(['ES256','ES384','ES512'].map((name: string) => PublicPlatform.wrapped('JWSAlgorithm',PublicValue.primitive(name)))));
    ['supportedRequestUriMethods','multiSignedRequestsPolicy','clockSkew','requestObjectAudienceCheckEnabled'].forEach((key: string) => value.fields.set(key,PublicDefaults.make('SignedRequestConfiguration',key)));
    return value;
  }
}
