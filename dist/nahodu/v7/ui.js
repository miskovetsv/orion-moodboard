const q=s=>document.querySelector(s)
const refs=[
['Бокс','Сила','Boxing','Весь корпус в замахе, перенос веса на ударе. Крупно – контакт перчатки с лапой и мелкая пыль.'],
['Футбол','Скорость','Football','Удар с лёта. В макро мяч занимает почти всю высоту. Справа из-за него видна одна бутса, стопа вытянута естественно.'],
['Баскетбол','Точность','Basketball','Выход под кольцо и бросок. Второй ракурс снизу на сверхширокий объектив. Мяч проходит сквозь целую сетку.'],
['Бег','Выносливость','Running','Бег по диагонали к камере. В крупном плане видны обе ноги и смена опоры. Минимум земли, немного пыли.'],
['Теннис','Реакция','Tennis','Замах и удар справа. Для макро ищем ракурс вдоль струн. Мяч уже отскочил, видна фактура ворса.'],
['Хоккей','Драйв','Ice','Разгон и резкое торможение. Камера почти на уровне льда. Лезвие режет лёд, крошка летит по касательной.']]
q('#list').innerHTML=refs.map(([sport,word,f,copy],i)=>'<article><div><span style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></span><img loading="lazy" src="art/'+String(i+5).padStart(2,'0')+'_'+f+'.png" alt="'+sport+'"></div><h3>'+sport+' <em>· '+word+'</em></h3><p>'+copy+'</p></article>').join('')
q('#dict').innerHTML=sports.map(s=>'<span>'+s+'</span>').join('')
function tab(id,selected,change){
 let btn=[...q(id).querySelectorAll('button')]
 function select(n){btn.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))}
 select(selected)
 btn.forEach((b,i)=>b.onclick=()=>{select(i);change(i)})
}
function fighters(){
 let c=q('#card'),ctx=c.getContext('2d'),style=0,scene=2,hood=true
 function render(){match(ctx,style,scene,hood);q('#download').download='FTB_'+['Saraykin','Kletskov','VS','Win_Saraykin','Win_Kletskov'][scene]+'_0'+(style+1)+(hood?'_hood':'')+'.png'}
 tab('#stage',scene,i=>{scene=i;render()});tab('#style',0,i=>{style=i;render()});tab('#hood',0,i=>{hood=!i;render()});render()
 q('#download').onclick=e=>{e.currentTarget.href=c.toDataURL('image/png')}
}
function demo(el){
 let n=+el.dataset.demo,d=20,t=n===2?.86:n===3?1.2:.5,mode=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,last=0,frame
 el.innerHTML='<canvas aria-label="Анимационный эскиз '+n+'" width="2048" height="640"></canvas><div class="controls"><button aria-label="Воспроизвести или поставить на паузу"></button><input aria-label="Позиция" type="range" min="0" max="'+d+'" step=".01"><span></span><button aria-label="На весь экран">⛶</button></div>'
 const loopStart=()=>mode===4?12:0
 let canvas=el.firstChild,c=canvas.getContext('2d'),[btn,range,timer,fs]=el.lastChild.children
 function paint(){drawWall(c,n,t,mode);range.value=t;timer.textContent=t.toFixed(1).replace('.',',')+' / '+d+' с';btn.textContent=playing?'Ⅱ':'▶'}
 function run(ms){if(!visible||!playing)return;if(!last)last=ms;if(ms-last>=50){t=loopStart()+(t-loopStart()+Math.min(.2,(ms-last)/1000))%(d-loopStart());last=ms;paint()}frame=requestAnimationFrame(run)}
 function update(){cancelAnimationFrame(frame);last=0;paint();if(visible&&playing)frame=requestAnimationFrame(run)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)update();else cancelAnimationFrame(frame)}).observe(el)
 canvas.onclick=btn.onclick=()=>{playing=!playing;update()}
 range.oninput=()=>{t=+range.value;playing=false;update()}
 fs.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(el.requestFullscreen)el.requestFullscreen();else el.classList.toggle('zoom')}
 if(n===3){tab('#forms',0,i=>{mode=i;t=i===4?12:i*4;range.min=loopStart();playing=true;update()})
 if(location.hash==='#finish'){q('#forms button:last-child').click();if(matchMedia('(prefers-reduced-motion: reduce)').matches){playing=false;t=16.4;update()}}}
 paint()
}
function adapt(){
 let a=q('#kv2').getContext('2d');block(a,0,0,1176,672,'#101010')
 for(let j=0;j<2;j++){a.save();a.beginPath();poly(a,j?[[720,0],[1176,0],[1176,672],[460,672]]:[[0,0],[715,0],[455,672],[0,672]]);a.clip();sportPic(a,j?3:0,j?842:292,366,767);a.restore()}
 txt(a,'ВКЛЮЧАЙСЯ',588,390,154,white,900,.12,'center',1072);logos(a,588,583,275)
 let b=q('#kv3').getContext('2d');b.save();b.translate(-160,0);b.scale(1.05,1.05);typeField(b,9,2);b.restore();txt(b,'НА ХОДУ',588,388,157,white,900,.1)
 let g=q('#kv4').getContext('2d');halo(g,0,130,906,'#607b14');halo(g,1200,667,600,'#293309');txt(g,'FIGHT THE BALL',588,321,121,white,900,.15,'center',986);logos(g,588,422,348)
}
const demosReady=Promise.all([document.fonts.load('900 130px Geo'),document.fonts.load('600 18px Geo'),loadImages({n:pack.n,r:pack.r,flags:pack.flags,sports:pack.sports,nik:'v7/nik.webp',alex:'v7/alex.webp'})]).then(()=>{fighters();document.querySelectorAll('.demo').forEach(demo);adapt()}).catch(e=>{console.error(e);q('#stage').insertAdjacentHTML('beforebegin','<p>Не удалось загрузить превью. Обновите страницу.</p>')})

;(()=>{
 const film=document.getElementById('photoFilm')
 if(!film)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let visible=false,resume=!reduced
 film.defaultMuted=film.muted=true
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   const next=entry.isIntersecting
   if(next===visible)return
   visible=next
   if(visible){if(resume)film.play().catch(()=>{})}
   else{resume=!film.paused;film.pause()}
  },{threshold:0}).observe(film)
 }else if(resume)film.play().catch(()=>{})
 const requested=location.hash
 if(requested==='#photo'||requested==='#photoFilm'){
   let userMoved=false
   const target=document.getElementById(requested.slice(1))
   function align(){
     if(!userMoved&&location.hash===requested)target.scrollIntoView({block:'start',behavior:'instant'})
   }
   for(const k of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(k,()=>{userMoved=true},{once:true,passive:true})
   const pageReady=document.readyState==='complete'?Promise.resolve():new Promise(ok=>window.addEventListener('load',ok,{once:true}))
   Promise.all([pageReady,demosReady,document.fonts.ready]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(align)))
 }
})()
