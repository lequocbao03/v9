import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import app from './index.js'
const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync('rooms.sql','utf8'))
const DB={prepare(q){return {bind(...args){let p=sql.prepare(q);return {first:()=>p.get(...args),run:()=>({meta:p.run(...args)})}}}}}
let now=Date.now(),code
Date.now=()=>now
let users=Array.from({length:16},()=>crypto.randomUUID())
let call=async(i,act,obj={})=>(await app.fetch(new Request('https://test/api',{method:'POST',body:JSON.stringify({id:users[i],name:'Bạn '+i,code,act,...obj})}),{DB})).json()
let room=()=>JSON.parse(sql.prepare('select data from rooms').get().data)
let bank=readFileSync('index.js','utf8').split('`')[1].trim().split('\n').map(x=>x.split('|'))
for(let q of bank){assert.equal(q.length,7);assert.equal(new Set(q.slice(2)).size,5);assert(q.every(v=>v.trim()))}
assert.equal(new Set(bank.map(q=>q[1].split(',')[0])).size,bank.length)
assert.equal(bank.length,600)
const page=await (await app.fetch(new Request('https://test/'),{DB})).text()
new Function(page.split('<script>')[1].split('</script>')[0])
const icons=JSON.parse(page.split('const topicIcons=')[1].split('\n')[0])
assert(page.includes('id="topicIcon"'))
for(const [cat] of bank)assert(icons[cat],cat)
assert.equal(icons['Thành phố'],'🏙️')
assert.equal(new Set(Object.values(icons)).size,Object.keys(icons).length)
console.log('Distinct topic icons',Object.keys(icons).length)
console.log('Questions',bank.length,'clues',bank.length*5)
code=(await call(0,'create')).code
for(let i=1;i<15;i++)assert.equal((await call(i,'join')).players.length,i+1)
assert.ok((await call(15,'join')).error)
assert.equal((await call(1,'start')).phase,'wait')
let seen=[]
for(let k=0;k<21;k++){
let init=await call(0,'start')
assert.equal(init.phase,'play')
let deck=room().deck
assert.equal(new Set(deck).size,30)
seen.push(...deck)
let t=init.turn
if(!k){
now=t+100
assert.ok((await call(0,'guess',{guess:'xyzxyz',turn:t})).feedback)
for(let j=0;j<5;j++){
now=t+10000*j+10
let sync=await call(j,'sync')
assert.equal(sync.clues.length,j+1);assert(!sync.answer)
let guess=bank[deck[0]][1].split(',')[0]
let q=await call(j,'guess',{guess,turn:t})
assert.equal(q.players[j].score,1000-200*j)
assert.equal((await call(j,'guess',{guess,turn:t})).players[j].score,1000-200*j)
}
for(let [i,delta,points] of [[5,49,1000],[6,50,999],[7,1234,976],[8,2567,949],[9,49999,1],[10,50000,0]]){
now=t+delta
let q=await call(i,'guess',{guess:bank[deck[0]][1].split(',')[0],turn:t})
assert.equal(q.players[i].score,points)
}
now=t+50000
assert.ok((await call(0,'sync')).answer)
now=t+54999
assert.ok((await call(0,'sync')).answer)
now=t+55001
assert.equal((await call(0,'sync')).index,2)
let burst=await Promise.all(users.slice(0,15).map((_,i)=>call(i,'guess',{guess:bank[deck[1]][1].split(',')[0],turn:t+55000})))
assert.equal(burst.filter(x=>x.error).length,0)
assert(room().p.every(p=>p.gain===1000))
}
now=t+55000*30
assert.equal((await call(0,'sync')).phase,'end')
}
assert.equal(new Set(seen.slice(0,bank.length)).size,bank.length)
await call(0,'leave')
assert((await call(1,'sync')).host)
console.log('PASS 15 clients, 21 rounds, continuous scoring, limits, unique cycle, host transfer')
