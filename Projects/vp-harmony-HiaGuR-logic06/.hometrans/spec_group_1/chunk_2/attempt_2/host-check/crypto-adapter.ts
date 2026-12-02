import { randomBytes, createPublicKey, verify, constants } from 'node:crypto';
export default {
 createRandom(){return {generateRandomSync(len){return {data:randomBytes(len)}}}},
 createAsyKeyGenerator(name){return {convertKeySync(pub,pri){return {pubKey:createPublicKey({key:Buffer.from(pub.data),format:'der',type:'spki'})}}}},
 createVerify(name){let key; return {async init(k){key=k},async verify(data,sig){let hash=name.match(/SHA(256|384|512)/)?.[0].toLowerCase();return verify(hash,Buffer.from(data.data),name.includes('|PSS|')?{key,padding:constants.RSA_PKCS1_PSS_PADDING,saltLength:constants.RSA_PSS_SALTLEN_DIGEST}:key,Buffer.from(sig.data))}}}
};
