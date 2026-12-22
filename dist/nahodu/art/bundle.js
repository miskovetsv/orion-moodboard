(()=>{
const button=document.getElementById('agzip')
const table=Uint32Array.from({length:256},(_,c)=>{for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c})
function bin(...a){const bytes=new Uint8Array(a.reduce((n,[v,len])=>n+len,0));let i=0;for(let [x,n] of a)while(n--){bytes[i++]=x&255;x>>>=8}return bytes}
function zipFiles(files){
 const parts=[],cd=[],enc=new TextEncoder()
 let offset=0,len=0
 for(let [key,data] of files){
  let name=enc.encode(key),crc=0xffffffff
  for(let i=0;i<data.length;i++)crc=table[(crc^data[i])&255]^(crc>>>8)
  const info=bin([20,2],[2048,2],[0,2],[0,2],[23958,2],[crc^0xffffffff,4],[data.length,4],[data.length,4],[name.length,2],[0,2])
  parts.push(bin([0x04034b50,4]),info,name,data)
  cd.push(bin([0x02014b50,4],[20,2]),info,bin([0,2],[0,2],[0,2],[0,4],[offset,4]),name)
  offset+=30+name.length+data.length;len+=46+name.length
 }
 return new Blob([...parts,...cd,bin([0x06054b50,4],[0,4],[files.length,2],[files.length,2],[len,4],[offset,4],[0,2])],{type:'application/zip'})
}
button.onclick=async()=>{
 if(location.protocol==='file:'){button.textContent='Откройте онлайн-версию';return}
 const original=button.innerHTML;button.disabled=true
 try{
  const list=window.artSet.files,items=[],queue=list.slice();let loaded=0
  button.textContent='Собираем архив…'
  await Promise.all(Array.from({length:5},async()=>{while(queue.length){
   const f=queue.shift(),reply=await fetch(f+'?kit=9')
   if(!reply.ok)throw Error(f)
   const arr=new Uint8Array(await reply.arrayBuffer())
   if(!arr.length)throw Error(f)
   items.push([f==='art/offline.html'?'index.html':f,arr]);loaded+=arr.length;button.textContent='Загружено · '+(loaded/1048576).toFixed(1)+' МБ'
  }}))
  const href=URL.createObjectURL(zipFiles(items.sort((a,b)=>a[0].localeCompare(b[0]))))
  let a=document.createElement('a');a.href=href;a.download='NaHodu_01_Arts_v09.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);button.innerHTML=original
 }catch(err){button.textContent='Повторить загрузку ↓'}
 finally{button.disabled=false}
}
})()

