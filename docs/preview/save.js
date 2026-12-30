export const worldKey='rainbow-village:preview:world:1', studioKey='rainbow-village:preview:studio:1'
const flag=x=>typeof x==='boolean'
const between=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b
const index=(x,a,b)=>Number.isInteger(x)&&between(x,a,b)
function validNight(t){
 const n=t.night
 if(n===undefined)return true
 if(!n||!index(n.stage,0,10)||!flag(n.following))return false
 if(n.stage&&(t.mentari!==14||t.chapter!==13))return false
 return index(n.count,0,({3:8,5:4,6:2})[n.stage]||0)
}
export function validTrip(t){
 return t&&validNight(t)&&(t.mentari===undefined||index(t.mentari,0,14))&&(t.chapter===undefined||index(t.chapter,0,13))&&index(t.rank,0,2)&&index(t.goal,-1,6)&&between(t.x,-260,260)&&between(t.z,-220,220)&&between(t.y,-16,120)&&
 between(t.pitch,-1.3,1.4)&&Number.isFinite(t.yaw)&&Number.isFinite(t.facing)&&[.74,1,1.65].includes(t.zoom)&&
 [t.muted,t.fast,t.flying,t.car].every(flag)&&(!t.flying||t.rank===2&&!t.car)&&
 Array.isArray(t.visited)&&t.visited.length<=7&&t.visited.every(n=>index(n,0,6))
}
export function parseBackup(text){
 if(text.length>1500000)throw Error()
 const data=JSON.parse(text,(key,v)=>{
  if(['__proto__','constructor','prototype'].includes(key)||typeof v==='string'&&(!/^[\w #.,:()%-]*$/.test(v)||v.length>256))throw Error()
  return v
 })
 if(data?.version!==1||data.game!=='rainbow-village'||!validTrip(data.world))throw Error()
 const s=data.studio
 if(s!==null&&(!s||!['cars','cakes','done','stars','pets','outfits','items'].every(k=>Array.isArray(s[k]))||!index(s.coins,0,1e9)))throw Error()
 return data
}
export function backupButtons(save){
 const note=document.getElementById('saveNote')
 document.getElementById('backup').onclick=()=>{
  try{
   if(!save())throw Error()
   const raw=JSON.stringify({game:'rainbow-village',version:1,world:JSON.parse(localStorage.getItem(worldKey)),studio:JSON.parse(localStorage.getItem(studioKey))})
   parseBackup(raw)
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
   a.download='Rainbow-Village-'+new Date().toISOString().slice(0,10)+'.json';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   note.textContent='Cadangan dibuat. Simpan file di tempat aman.'
  }catch{note.textContent='Cadangan belum berhasil dibuat.'}
 }
 document.getElementById('restore').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return
  try{
   if(file.size>1500000)throw Error()
   const data=parseBackup(await file.text())
   if(!confirm('Pulihkan '+data.world.visited.length+' kristal dan data Studio? Progres saat ini akan diganti.'))return
   const prev=localStorage.getItem(worldKey)
   localStorage.setItem(worldKey,JSON.stringify(data.world))
   try{
    if(data.studio===null)localStorage.removeItem(studioKey)
    else localStorage.setItem(studioKey,JSON.stringify(data.studio))
   }catch(err){
    if(prev===null)localStorage.removeItem(worldKey)
    else localStorage.setItem(worldKey,prev)
    throw err
   }
   save(false);location.reload()
  }catch{note.textContent='Tidak bisa memulihkan. Periksa file dan ruang penyimpanan.'}
 }
}
