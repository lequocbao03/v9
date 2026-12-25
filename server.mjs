import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import app from './index.js'
const sql=new DatabaseSync(process.env.DB_FILE||':memory:')
if(!sql.prepare("select name from sqlite_master where name='rooms'").get())sql.exec(readFileSync('rooms.sql','utf8'))
const DB={prepare(q){return {bind(...args){let p=sql.prepare(q);return {first:()=>p.get(...args),run:()=>({meta:p.run(...args)})}}}}}
createServer(async(req,res)=>{
try{
let body=''
for await(let chunk of req){body+=chunk;if(body.length>3000){res.writeHead(413).end();return}}
let out=await app.fetch(new Request('http://localhost/',{method:req.method,body:req.method==='POST'?body:undefined}),{DB})
res.writeHead(out.status,Object.fromEntries(out.headers));res.end(await out.text())
}catch{res.writeHead(400);res.end()}
}).listen(Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||3000,'0.0.0.0')
