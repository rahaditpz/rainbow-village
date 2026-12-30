// The story has its own save slot within the village save.
const tale=data.tale??={at:0,active:false,age:0,things:[],hair:0}
const chapters=[
 ['Pesta Mimi','Merah','#ef475f',0],
 ['Mobil buah','Oranye','#ff8625',3],
 ['Kebun haus','Kuning','#f4bd13',2],
 ['Obat Bubu','Hijau','#36bc8b',4],
 ['Laut bernyanyi','Biru','#36aff6',5],
 ['Gaun festival','Ungu','#9960d9',0],
 ['Pohon Pelangi','Pink','#f458af',1]]
const stopAt=[[0,12],[-16,-12],[16,-12],[0,-12],[16,12]]
const field=(title,x,z,label,tip,kind=0,item='')=>({title,x,z,label,tip,kind,item})
const friendTask=(title,x,z,tip,done=false)=>field(title,x,z,done?'Berikan':'Sapa',tip,done?'gift':'talk')
const lab=(code,label)=>({title:'Racik '+label,mode:0,code,tip:'Ketuk warna sesuai resep. Setiap bulatan berarti satu tetes.',item:label})
const storySteps=[
 friendTask('Temui Mimi',-4,1,'Besok aku ulang tahun! Mau buatkan kue stroberi? Cari buah merah di kebun, ya!'),
 field('Petik stroberi',-47,-5,'Petik','Dekati stroberi besar di Kebun Mentari. Ketuk Petik.',1,'Stroberi'),
 field('Ambil susu',-53,-17,'Ambil','Cari botol putih di depan lumbung. Susunya untuk krim!',2,'Susu'),
 lab('03','krim stroberi'),
 {title:'Hias kue Mimi',mode:1,tip:'Pakai krim dari tas. Pilih gambar stroberi, lalu ketuk kuemu. Ketuk Simpan.',item:'Kue Mimi'},
 friendTask('Antar kue ke Mimi',-4,1,'Terima kasih! Kuenya cantik sekali. Ini kristal merah untukmu!',true),
 friendTask('Sapa Momo',-53.3,3.5,'Buahku mau kuantar ke desa. Tolong buatkan mobil oranye dengan stiker buah!'),
 field('Petik jeruk',-63,16,'Petik','Cari jeruk di antara pohon kebun. Ketuk Petik.',3,'Jeruk'),
 lab('01','cat oranye'),
 {title:'Cat mobil buah',mode:4,tip:'Pakai cat dari tas. Tempel stiker ceri atau kiwi di bodi. Ketuk Jalan!',item:'Mobil buah'},
 field('Bawa mobil ke jembatan',-34,8,'Bawa buah','Ketuk Mobil lalu Naik. Tahan Gas menuju jembatan. Berhenti di tanda kuning.', 'drive','Keranjang buah'),
 friendTask('Kirim buah ke Lulu',-13,-4,'Buahnya sampai! Ini kristal oranye. Aku juga mau minta bantuan di kebun.',true),
 friendTask('Dengar cerita Lulu',-13,-4,'Bungaku layu. Tanam benih baru dan beri pupuk kuning, ya!'),
 field('Tanam benih',-64,-11,'Tanam','Cari pot di dekat bunga matahari. Ketuk Tanam.',4,'Benih'),
 lab('13','pupuk kuning'),
 field('Siram tunas',-64,-11,'Siram','Bawa pupuk dari tas ke pot yang kamu tanami.',5,'Bunga mekar'),
 field('Petik bunga',-64,-11,'Petik','Bunga sudah mekar. Petik satu untuk Lulu.',6,'Bunga matahari'),
 friendTask('Beri bunga ke Lulu',-13,-4,'Wah, kebunku cerah lagi. Kamu tumbuh menjadi Penjaga Muda!',true),
 friendTask('Jenguk Bubu',55.7,3.5,'Aduh, kakiku sakit. Bisa buatkan ramuan dari daun dan embun?'),
 field('Cari daun ajaib',45,-10,'Ambil','Cari daun besar di dekat jamur Hutan Peri.',7,'Daun ajaib'),
 field('Ambil embun',65,-4,'Ambil','Ikuti cahaya kuning sampai kamu melihat tetes biru.',8,'Embun'),
 lab('12','sari daun'),
 {title:'Buat obat di Magic Lab',mode:2,tip:'Tambahkan sari daun dari tas. Ketuk putih satu kali, lalu ketuk Buat obat.',item:'Obat Bubu'},
 friendTask('Obati Bubu',55.7,3.5,'Aku sudah bisa melompat lagi! Ini kristal hijau. Terima kasih sudah merawatku.',true),
 friendTask('Temui Kiki',21.7,45.5,'Karang di laut kehilangan warnanya! Cari kerang dan mutiara untuk meracik warna laut.'),
 field('Cari kerang',8,49,'Ambil','Cari kerang merah muda di pasir Pantai Mutiara.',9,'Kerang merah muda'),
 field('Berenang cari mutiara',-6,61,'Ambil','Turun dari mobil. Jalan ke air dan berenang ke mutiara putih.',10,'Mutiara'),
 lab('23','pewarna laut'),
 field('Warnai karang',15,58,'Warnai','Berenang ke karang pucat. Gunakan warna laut dari tas.',11,'Karang biru'),
 friendTask('Sapa Kiki lagi',21.7,45.5,'Warna laut sudah kembali! Kristal biru ini untukmu.',true),
 friendTask('Undangan festival',-4,1,'Aku akan menari di festival. Boleh buatkan gaun ungu muda untukku?'),
 field('Ambil bunga merah',-48,-12,'Petik','Cari bunga merah di Kebun Mentari.',12,'Bunga merah'),
 field('Cari batu biru',6,-43,'Ambil','Ikuti jalan setapak ke Bukit Bintang. Ambil batu biru.',13,'Batu biru'),
 lab('023','pewarna lavender'),
 {title:'Jahit gaun Mimi',mode:3,tip:'Pakai pewarna dari tas. Pilih rambut dan model gaun sesukamu, lalu ketuk Simpan.',item:'Gaun lavender'},
 friendTask('Beri Mimi gaunnya',-4,1,'Pas sekali! Aku akan memakainya di pesta. Satu kristal lagi, yuk!',true),
 ...levels.slice(1).map((a,j)=>({title:['Warna pertama','Warna pastel','Takaran warna','Tiga macam cat','Ahli warna'][j],mode:0,level:j+1,tip:'Kumpulkan semua bintang di level '+(j+1)+'. Ketuk warna pada resep. Bintang lama tetap dihitung.'})),
 field('Bangunkan Pohon Pelangi',0,-59,'Bersinar','Naik ke puncak Bukit Bintang. Ketuk Bersinar untuk menerima kristal terakhir!','tree')
]
const activeStep=()=>tale.active?storySteps[tale.at]:null
const rank=()=>tale.at===42?2:tale.at>=18?1:0
const ranks=['Penjaga Cilik','Penjaga Muda','Penjaga Pelangi']
const storyPos=s=>s.mode==null?[s.x,s.z]:stopAt[s.mode]
const leftStar=l=>levels[l].findIndex((_,j)=>!stars.has(l+'-'+j))
const bookTopics=[
 ['Desa 3D','Pilih Mulai petualangan untuk membantu Mimi.','Ikuti panah. Saat sudah dekat, ketuk tombol misi di bawah Tas Ajaib.','Ketuk Tas Ajaib untuk melihat Studio yang sudah terbuka.'],
 ['Color Lab','Pilih Bebas untuk mencoba warna atau pilih angka untuk tantangan.','Ketuk cat atau seret ke piring. Dua bulatan sama berarti dua tetes.','Salah warna? Ketuk Urungkan. Ketuk Bersihkan untuk mulai lagi.'],
 ['Toko kue','Pilih bentuk kue. Ketuk Krim atau Dasar, lalu pilih warna.','Pilih hiasan, lalu ketuk kuemu. Geser hiasan untuk memindahkannya.','Ketuk Simpan. Untuk pesanan, ikuti contoh di atas kue lalu ketuk Sajikan.'],
 ['Magic Lab','Lihat warna dan jumlah tetes yang diminta. Ketuk Petunjuk jika lupa.','Ketuk cat satu per satu. Kalau salah, ketuk Urungkan.','Ketuk telur untuk menetaskan teman baru.'],
 ['Baju','Ketuk Rambut lalu campur warna. Kamu juga bisa mewarnai Gaun, Sepatu, dan Pita.','Pilih rambut dan model baju di kanan. Ketuk Simpan untuk menyimpannya.','Pilih 6 Misi untuk mencoba tantangan. Ikuti contoh lalu ketuk Tampil.'],
 ['Bengkel','Pilih mobil. Ketuk Bodi atau Roda untuk mewarnainya.','Pilih hiasan atap dan roda. Ketuk stiker lalu ketuk mobil.','Ketuk Jalan! untuk menyimpan mobil dan melihatnya melaju.'],
 ['Album','Buka Studio lalu pilih Album & teman.','Ketuk Album busana untuk melihat bajumu.','Ketuk Temanku untuk melihat teman dari telur.']
]
function crystalIcon(i,lit=true){
let c=lit?chapters[i][2]:'#d6cadf'
return svg(path('M50 2L87 28L81 71L50 98L19 71L13 28Z',c)+path('M50 2L64 34L36 34Z M13 28L36 34L19 71Z','#ffffff88')+path('M64 34L87 28L81 71L50 98Z','#4b227944')+path('M36 34L64 34L50 98Z','#ffffff44')+star(32,28,.55,'white'),'0 0 100 100')
}
function recipeLine(g){return '<div class="ink">'+[...g].map(i=>'<span>'+dot(paints[i])+names[i]+'</span>').join(' + ')+' = <span>'+dot(mix(g))+labels[g]+'</span></div>'}
const book=$('#manual')
let page=0,leaf=0
function shutBook(){book.hidden=true;book.replaceChildren()}
function bookAction(title,code,primary=false){return '<button '+(primary?'class="plum"':'')+' onclick="'+code+'">'+title+'</button>'}
function guide(tab=0,index=0){
 cancelDrag();page=tab;leaf=index;book.hidden=false
 const btn=bookAction
 let saved
 try{saved=JSON.parse(localStorage.getItem(studioStory.worldKey))}catch{}
 const step=studioStory.steps[saved?.chapter]?Number(saved.chapter):0
 const third=step===13&&saved.mentari===14
 const [name,tip]=third?(studioStory.nightTasks[saved.night?.stage]||studioStory.nightTasks[0]):step===13?studioStory.hunt[studioStory.threadStep(saved.mentari)]:studioStory.steps[step]
 const form=['Cilik','Muda','Pelangi'][saved?.rank]||'Cilik'
 const inTask=town.hidden&&((step===5&&mode===0&&!level)||(step===6&&mode===1&&!order))
 const go=btn(inTask?'Lanjut di sini':!step?'Mulai cerita':step===13?'Kembali ke desa':'Lanjutkan misi',inTask?'shutBook()':'followStory()',true)
 let left='',right=''
 if(tab===0){
  left='<small>'+(third?'BAB 3 · Malam Tanpa Lampu':step===13?'BAB 2 · Pita yang Terbang':'BAB 1 · Pagi yang Kehilangan Warna')+'</small><div class="portrait">'+pet(0)+'</div><h3>'+(!step?'Halo, aku Mimi!':name)+'</h3>'
  right='<small>'+(!step?'Mulai di desa':third?'Hutan Peri':step===13?'Kebun Mentari':'Misi sekarang')+'</small><h3>'+(!step?'Bantu Mimi':name)+'</h3><p>'+tip+'</p>'+go+btn('Tutup buku','shutBook()')
 }else if(tab===1){
  const trail=studioStory.trail
  left='<h3>Urutan Bab 1</h3><div class="checklist">'+trail.map(([n,title],i)=>{
   const done=step>=(trail[i+1]?.[0]??13)
   return '<div class="'+(!done&&step>=n?'current':'')+'">'+(done?'✓':i+1)+'　'+title+'</div>'
  }).join('')+'</div>'
  right='<h3>'+name+'</h3><p>'+tip+'</p>'+go
 }else if(tab===2){
  const [topic,...lines]=bookTopics[index]
  left='<h3>Aku mau belajar…</h3><div class="chips">'+bookTopics.slice(0,3).map(([n],i)=>btn(n,'guide(2,'+i+')',i===index)).join('')+'</div>'
  right='<h3>'+topic+'</h3>'+lines.map((t,i)=>'<p class="instruction"><span>'+(i+1)+'</span>'+t+'</p>').join('')+btn('Tanya Mimi','guide()',true)
 }else if(tab===3){
  const all=levels.flat().concat('011'),g=all[index]
  left='<h3>Resep warna</h3><div class="recipes">'+all.map((g,i)=>btn(dot(mix(g))+labels[g],'guide(3,'+i+')',i===index)).join('')+'</div>'
  right='<div class="sample">'+dot(mix(g))+'</div><h3>'+labels[g]+'</h3><p>Ketuk dari kiri ke kanan.</p>'+recipeLine(g)+btn('Coba di Color Lab','practice('+index+')',true)
 }else{
  left='<small>Penjaga di desa</small><img style="width:17cqw;border-radius:50%" src="./'+form+'.png"><h3>Penjaga '+form+'</h3>'
  right='<h3>Petualanganku</h3><p>'+new Set(saved?.visited||[]).size+' dari 7 kristal jelajah</p><p>Kristal ini boleh kamu cari kapan saja. Buka Tugasku untuk petunjuk Mimi.</p>'+btn('Ke desa 3D','leaveStudio()',true)
 }
 book.innerHTML='<div class="spine"><div class="tabs">'+['Tanya Mimi','Cerita','Cara main','Resep','Aku'].map((n,j)=>btn(n,'guide('+j+')',j===tab)).join('')+btn('Tutup ×','shutBook()')+'</div><div class="leaves"><div>'+left+'</div><div>'+right+'</div></div></div>'
}
function studioHelp(){town.hidden?guide(2,mode+1):guide()}
function pauseStory(){
pop.hidden=true;
tale.active=false;shutBook();save();city?.refresh()
if(town.hidden&&$('#world').hidden)enter(mode)
say('Cerita disimpan. Lanjutkan dari Buku kapan saja.')
}
function openStudio(i){
cancelDrag();if(visiting){city.pause();$('#world').hidden=true;main.classList.remove('exploring')}
pop.hidden=true;enter(i)
}
function practice(i){
tale.active=false;shutBook();save();city?.refresh();openStudio(0)
let g=levels.flat().concat('011')[i]
let l=levels.findIndex(a=>a.includes(g))
if(l>0)start(l,levels[l].indexOf(g))
}
function followStory(){leaveStudio(true)}
function setupStory(i){
let s=activeStep();if(!s||s.mode!==i)return
if(s.level){
let j=leftStar(s.level)
if(j>=0)start(s.level,j)
else storyComplete()
}else if(s.code)hint.textContent='Racik '+labels[s.code]+'. Buka Buku untuk melihat resep.'
else if(i===2)storyPotion()
else if(i===1||i===3||i===4)showDye()
}
function showDye(){
let s=activeStep()
if(!s||s.mode!==mode||![1,3,4].includes(mode))return
let g=storySteps[tale.at-1].code
hint.innerHTML=option(dot(mix(g))+' Pakai '+storySteps[tale.at-1].item,'applyDye()',true)
}
function applyDye(){
let color=css(mix(storySteps[tale.at-1].code))
if(mode===3){part=0;look[0]=color;drops=[];mission=-1;studio();hint.textContent='Gaun Mimi sudah siap. Ketuk Simpan!'}
else{
if(order)openMaker(1)
change(()=>{slot=0;recipe=[];design.colors[0]=color})
hint.textContent=mode===1?'Tempel stroberi lalu ketuk Simpan!':'Tempel ceri atau kiwi lalu ketuk Jalan!'
}
tale.applied=tale.at;save();fx('pop')
}
function storyPotion(){
$('#goal').innerHTML='<div class=row>'+dot(mix('123'))+'Obat Bubu</div>'
$('#art').innerHTML=svg(potion(css(mix(drops.length?'12'+drops.join(''):'12'))))
$('#history').innerHTML=dot(mix('12'))+' Sari daun '+drops.map(k=>dot(paints[k])).join('')
next.hidden=drops.join('')!=='3';next.disabled=false;next.textContent='Buat obat'
$('#clear').disabled=$('#undo').disabled=!drops.length
hint.textContent=!drops.length?'Sari daun sudah masuk. Tambahkan satu tetes putih.':next.hidden?'Ketuk Bersihkan lalu pilih putih.':'Bagus! Ketuk Buat obat.'
}
function storyCraft(){
let s=activeStep()
if(!s||s.mode!==mode)return false
if(mode===2){if(drops.join('')==='3')storyComplete();return true}
let g=storySteps[tale.at-1].code
if(mode===1&&order)return false
if(mode===3)commitPart()
if(tale.applied!==tale.at||(mode===3?look[0]:design.colors[0])!==css(mix(g))){
showDye();say('Ketuk tombol warna di bawah dulu.');return true
}
if(mode===3){look[3]=hairColor(look,hairdo);tale.dress={a:[...look],s:style,h:hairdo};data.outfits.unshift(tale.dress);data.outfits.length=Math.min(6,data.outfits.length);trip.wear=tale.dress}
else{
if(!design.marks.some(a=>mode===1?a[0]===1:[0,6].includes(a[0]))){say(mode===1?'Tempel stroberi dulu!':'Tempel stiker ceri atau kiwi dulu!');return true}
let list=mode===1?data.cakes:data.cars
list.unshift(structuredClone(design));list.length=Math.min(8,list.length)
if(mode===4)data.garage=structuredClone(design)
else tale.cake=structuredClone(design)
}
storyComplete();return true
}
function storyColor(){
let s=activeStep()
if(s?.mode!==0)return
if(s.code&&[...drops].sort().join('')===s.code)return storyComplete()
if(s.level&&leftStar(s.level)<0)return storyComplete()
if(s.level&&won)next.textContent='Berikutnya →'
if(s.code&&drops.length>=s.code.length)hint.textContent='Belum pas. Ketuk Bersihkan, lalu lihat resep di Buku.'
}
function storyComplete(){
let s=activeStep()
if(!s)return
if(s.item){if(s.code||s.mode!=null)tale.things=[];tale.things.push(s.item)}
tale.at++
let crystal=tale.at%6===0,stage=tale.at===18||tale.at===42
if(crystal){tale.things=[];data.coins+=6}
if(stage)tale.age=rank()
if(tale.at===42)tale.active=false
save();city?.refresh();fx('win')
if(stage)return transformScene()
let j=Math.floor((tale.at-1)/6)
let text=crystal?'Kristal '+chapters[j][1]+' · +6 koin':s.title+' ✓'
let pic=crystal?crystalIcon(j):s.mode===1?svg(art(tale.cake,false)):s.mode===4?svg(art(data.garage,true)):s.mode===3?avatarPicture(tale.age):s.code?svg(potion(css(mix(s.code)))):pet(chapters[j][3])
modal(text,'<div class="keepsake">'+pic+'</div><p>'+(s.item?s.item+' masuk ke tas!':'Hebat, kamu berhasil!')+'</p><p>Selanjutnya · '+storySteps[tale.at].title+'</p><div class=row>'+option('Buka buku','guide()')+option('Ayo ke sana','followStory()',true)+'</div>')
$('.panel>p:last-child').innerHTML=option('Ke desa','finishBreak()')
}
function finishBreak(){shutBook();pop.hidden=true;if(visiting)exitCity();else home()}
function avatarPicture(n){
let [a,s,h]=wardrobe3D()
return svg(doll(a,s,h,n))
}
function transformScene(){
let r=rank()
if(r===2){growthUntil=performance.now()+93000;soundscape("growing",true)}
modal(r===2?'Kamu Penjaga Pelangi!':'Kamu Penjaga Muda!','<div class="awakening"><div>'+avatarPicture(r)+'</div>'+chapters.slice(0,r===1?3:7).map((_,i)=>'<span style="--angle:'+i*360/(r===1?3:7)+'deg">'+crystalIcon(i)+'</span>').join('')+'</div><p>'+(r===2?'Kamu sudah tumbuh jadi remaja. Terima kasih sudah membantu semua teman!':'Tiga kristal terkumpul. Lihat, kamu tumbuh lebih tinggi!')+'</p><div class=row>'+option('Lemari ajaib','guide(4)')+option(r===2?'Ke Pulau Pelangi':'Lanjut cerita',r===2?'islandMenu()':'followStory()',true)+'</div>')
$('.panel>p:last-child').innerHTML=option('Ke desa','finishBreak()')
}
function chooseAge(n){
if(n>rank())return
tale.age=n;save();city?.refresh()
if(mode===3&&town.hidden&&$('#world').hidden)fashion()
guide(4)
}
function storyTalk(){
let s=activeStep()
if(!s)return
let j=Math.floor(tale.at/6)
talk(chapters[j][3],s.tip,option(s.kind==='gift'?'Berikan':'Aku bantu!','storyComplete()',true))
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!book.hidden)shutBook()})
function islandMenu(){
if(rank()!==2)return
shutBook()
modal('Pulau Pelangi','<p>Hadiah untuk Penjaga Pelangi</p><div class="destinations">'+['Ke pulau','Sekolah seni','Salon','Panggung','Toko kueku','Lantai dua',tale.scooter?'Pakai mobil':'Pakai skuter'].map((s,i)=>option(s,'bonusPlace('+i+')',i===0)).join('')+'</div><p>'+option('Lihat perubahan lagi','transformScene()')+'</p>')
}
function bonusPlace(i){
if(rank()!==2)return
pop.hidden=true
if(i===6){tale.scooter=!tale.scooter;save();city?.refresh();say(tale.scooter?'Skuter siap! Ketuk Naik di kota.':'Mobil siap!');return}
if(i===4){openStudio(1);openMaker(1,true);return}
if(i===2)return salon()
if(i===3)return runway()
if(i===1)return artClass()
main.classList.remove('making','fashion','play');trip.started=true;journey()
if(city){pop.hidden=true;city.island(i===5)}
}
function salon(){
modal('Salon Pelangi','<div class="keepsake">'+avatarPicture(tale.age)+'</div><div class=row>'+hairNames.map((v,i)=>option(v,'changeLook('+i+')')).join('')+'</div><p class=row>'+['#ff689f','#8859dc','#3b2848','#67d6c7','#efab4b','#77aaff'].map((v,i)=>'<button aria-label="Warna rambut '+(i+1)+'" onclick="changeLook(-1,\''+v+'\')"><i style="background:'+v+'"></i></button>').join('')+'</p>')
}
function changeLook(i,tint){
let [a,s,h]=wardrobe3D()
trip.wear={a:[...a.slice(0,3),tint||hairColor(a,h)],s,h:i<0?h:i};if(tint)tale.tint=tint
save();city?.refresh();salon()
}
function runway(){
modal('Panggung Pelangi','<div class="showtime">'+avatarPicture(tale.age)+'</div><p>Penonton suka gayamu!</p><div class=row>'+option('Pilih baju','openStudio(3)')+option('Tampil lagi','runway()')+'</div>');fx('win')
}
function artClass(){
tale.mosaic??=Array(24).fill('#fff')
let active=tale.brush||'#ff86af'
modal('Sekolah seni','<p>Pilih warna, lalu ketuk petak untuk melukis.</p><div class="mosaic">'+tale.mosaic.map((v,i)=>'<button aria-label="Petak '+(i+1)+'" style="background:'+v+'" onclick="paintTile('+i+')"></button>').join('')+'</div><p class=row>'+paints.map((v,i)=>'<button aria-label="'+names[i]+'" onclick="pickBrush('+i+')" class="'+(active===css(v)?'on':'')+'">'+dot(v)+'</button>').join('')+'</p><small>Lukisanmu tersimpan di lantai dua.</small>')
}
function paintTile(i){tale.mosaic[i]=tale.brush||'#ff86af';save();artClass()}
function pickBrush(i){tale.brush=css(paints[i]);save();artClass()}

function evolutionGallery(){
 book.innerHTML='<div class="spine gallery"><div class="tabs"><strong>Tiga wujud penjaga</strong>'+bookAction('Kembali','guide(4)')+'</div><canvas width="1280" height="720"></canvas><div class="names">'+ranks.map((v,i)=>'<b>'+v+'<small>'+['Awal cerita','3 kristal','7 kristal'][i]+'</small></b>').join('')+'</div></div>'
 try{if(!city)city=createCity();city.gallery(book.querySelector('canvas'))}
 catch(err){console.error(err);book.querySelector('canvas').outerHTML='<div style="display:flex">'+[0,1,2].map(avatarPicture).join('')+'</div>'}
}
