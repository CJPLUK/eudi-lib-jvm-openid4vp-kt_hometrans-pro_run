import assert from 'node:assert/strict';
import { generateKeyPairSync, createPublicKey, sign, verify } from 'node:crypto';
import { utf8, utf8Text, fromBase64Url, toBase64Url, publicKeySpki, ecdsaSignatureDer } from './JoseBytes.ts';
let count=0;const check=(f:()=>void)=>{f();count++};
for (const text of ['','ASCII','姓名☃','𠮷🙂']) {
 check(()=>assert.deepEqual(Buffer.from(utf8(text)),Buffer.from(text,'utf8')));
 check(()=>assert.equal(utf8Text(utf8(text)),text));
 check(()=>assert.deepEqual(Buffer.from(fromBase64Url(toBase64Url(utf8(text)))),Buffer.from(text,'utf8')));
}
check(()=>assert.throws(()=>utf8Text(new Uint8Array([0xc0,0x80]))));
check(()=>assert.throws(()=>utf8Text(new Uint8Array([0xed,0xa0,0x80]))));
check(()=>assert.throws(()=>utf8Text(new Uint8Array([0xf4,0x90,0x80,0x80]))));
check(()=>assert.throws(()=>fromBase64Url('a')));
for (const [curve,hash] of [['prime256v1','sha256'],['secp384r1','sha384'],['secp521r1','sha512']]) {
 const {publicKey,privateKey}=generateKeyPairSync('ec',{namedCurve:curve});const jwk=publicKey.export({format:'jwk'});
 const target=publicKeySpki(jwk as never);const actual=publicKey.export({format:'der',type:'spki'});
 check(()=>assert.deepEqual(Buffer.from(target),actual));
 const payload=Buffer.from('this run cryptographic conversion vector');const raw=sign(hash,payload,{key:privateKey,dsaEncoding:'ieee-p1363'});
 check(()=>assert.equal(verify(hash,payload,createPublicKey({key:Buffer.from(target),type:'spki',format:'der'}),ecdsaSignatureDer(raw)),true));
}
const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});const jwk=publicKey.export({format:'jwk'});const spki=publicKeySpki(jwk as never);
check(()=>assert.deepEqual(Buffer.from(spki),publicKey.export({format:'der',type:'spki'})));
const payload=Buffer.from('rsa this run vector');const signature=sign('sha256',payload,privateKey);
check(()=>assert.equal(verify('sha256',payload,createPublicKey({key:Buffer.from(spki),format:'der',type:'spki'}),signature),true));
console.log(JSON.stringify({assertions:count,scope:'host this-run conversion vectors only; not HarmonyOS CryptoFramework execution or application acceptance'}));
