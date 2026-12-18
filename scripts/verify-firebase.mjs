import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, deleteUser } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, getDoc, doc, setDoc, deleteDoc, terminate } from 'firebase/firestore';
import assert from 'node:assert/strict';

const settings = { projectId:'demo-bursastore',apiKey:'demo-only' };
const first = initializeApp(settings,'first');
const second = initializeApp(settings,'second');
const nodes = [first,second].map(app => {
  const auth = getAuth(app), db = getFirestore(app);
  connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
  connectFirestoreEmulator(db,'127.0.0.1',8080);
  return {auth,db};
});
try {
  const password='Example2026!';
  const [alice,bob] = await Promise.all(nodes.map((node,i)=>createUserWithEmailAndPassword(node.auth,`integration-${crypto.randomUUID()}-${i}@example.test`,password)));
  const id = alice.user.uid;
  const own = doc(nodes[0].db,'users',id);
  await setDoc(own,{id,email:alice.user.email});
  assert((await getDoc(own)).exists());
  for(const name of ['addresses','cart','favorites','orders','reviews']){
    const child = doc(nodes[0].db,'users',id,name,'default');
    await setDoc(child,{value:[name]});
    assert.deepEqual((await getDoc(child)).data().value,[name]);
    await assert.rejects(getDoc(doc(nodes[1].db,'users',id,name,'default')), e=>e.code==='permission-denied');
    await deleteDoc(child);
  }
  await assert.rejects(setDoc(doc(nodes[1].db,'users',id),{id}), e=>e.code==='permission-denied');
  await deleteDoc(own);
  await Promise.all([deleteUser(alice.user),deleteUser(bob.user)]);
  console.log('Firebase Auth + Firestore: 6 koleksiyon, aynı UID erişimi, çapraz kullanıcı okuma/yazma engeli.');
} finally {
  await Promise.all(nodes.map(({db})=>terminate(db)));
  await Promise.all([first,second].map(deleteApp));
}
