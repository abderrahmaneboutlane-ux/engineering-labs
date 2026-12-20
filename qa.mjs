import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
const source=readFileSync(new URL('./database.js',import.meta.url),'utf8').replace(/^import .*expo-sqlite.*$/m,'');
for (const mode of ['new','legacy','partial']) {
 test(mode+' schema | migration, save, reload, JSON, sort, deletion',async()=>{
 const conn=new DatabaseSync(':memory:');
 try {
 if(mode!=='new'){
 conn.exec('CREATE TABLE commandes (id INTEGER PRIMARY KEY AUTOINCREMENT,date TEXT,total REAL,contenu TEXT'+(mode==='partial'?',latitude REAL':'')+')');
 conn.exec("INSERT INTO commandes(date,total,contenu) VALUES ('2000-01-01',5,'[]')");
 }
 globalThis.openDatabaseAsync=async()=>({execAsync:s=>conn.exec(s),getAllAsync:s=>conn.prepare(s).all(),runAsync:(s,...args)=>conn.prepare(s).run(...args)});
 const open=async id=>import('data:text/javascript,'+encodeURIComponent(source)+'#'+mode+id);
 const db=await open(1);await db.initDB();
 const legacy=mode==='new'?0:1;
 assert.deepEqual(conn.prepare('PRAGMA table_info(commandes)').all().map(x=>x.name),['id','date','total','contenu','latitude','longitude']);
 await db.sauvegarderCommande([],0,null,null);
 assert.equal((await db.getCommandes()).length,legacy);
 const items=[{id:1,nom:"L'été",quantite:2}];
 await db.sauvegarderCommande(items,12.5,0,-5);
 await db.sauvegarderCommande(items,25,null,null);
 const reloaded=await open(2);
 const rows=await reloaded.getCommandes();
 assert.equal(rows.length,legacy+2);assert.deepEqual(rows[1].contenu,items);
 assert.equal(rows[0].total,25);assert.equal(rows[1].latitude,0);assert.equal(rows[1].longitude,-5);
 assert.equal(rows[0].latitude,null);
 await reloaded.supprimerCommande(rows[0].id);
 const left=await reloaded.getCommandes();assert.equal(left.length,legacy+1);
 if(legacy)assert.equal(left.at(-1).total,5);
 }finally{conn.close()}
 });
}

