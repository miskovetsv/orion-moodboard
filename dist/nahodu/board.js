const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)], player=$('#film'), cover=$('#cover'), box=$('#detail')
const id=n=>String(n).padStart(2,'0'), tm=t=>t.toFixed(1).replace('.',',').padStart(4,'0'), span=n=>tm(shots[n-1][0])+' – '+tm(n===17?45:shots[n][0])+' с'
let version='A',current=1,filter=0,mode='hall',variant='A',sub=0
const shot=(n,v)=>n===16&&v==='B'?shots[17]:n===15&&v==='B'?[36.8,'Fight the Ball','Название появляется в две строки на графитовом фоне. Контур букв остаётся ровным.']:shots[n-1]
const sport=n=>n>=5&&n<=10
const stages=(n,v)=>sport(n)?[[n,"Титр"],[n+24,"Вход"],[n===10?26:n+25,"Переход"]]:({1:[[1,'Свет в стыках'],[25,'Темнота']],2:[[2,'Два силуэта'],[21,'Боксёр'],[22,'Баскетболистка']],3:[[3,'Логотип'],[23,'Свет в камне']],10:[[10,'Торможение'],[26,'Конёк на одной грани']],11:[[11,'Спортсмены'],[26,'Конёк'],[12,'Вся стена']]})[n]||[[v==='B'&&n===16?18:v==='B'&&n===15?24:n,'']]
function pic(n,v,step=0){return '<span class="picture"><img loading="lazy" src="'+id(stages(n,v)[step][0])+'.webp?v=09" alt="'+shot(n,v)[1]+'"></span>'}
function sequence(n,v){
 if(!sport(n))return ''
 return '<div class="strip">'+[1,0,2].map(j=>'<button data-open="'+n+'" data-v="'+v+'" data-phase="'+j+'">'+pic(n,v,j)+'<span>'+stages(n,v)[j][1]+'</span></button>').join('')+'</div>'
}
function tile(n,v,compare=false){
 const [t,name,copy]=shot(n,v)
 let label=compare?(v==='A'?'А · Фирменные плашки':'Б · Без плашек'):name
 return '<article><button aria-label="Увеличить кадр '+id(n)+'" class="photo" data-open="'+n+'" data-v="'+v+'">'+pic(n,v)+'</button><div class="shothead"><span>'+(compare?'ФИНАЛ '+(v==='A'?'А':'Б'):'КАДР '+id(n))+'</span><button data-t="'+(compare?36.8:t)+'" data-v="'+v+'">▸ &nbsp;'+(compare?'36,8 – 43,4 с':span(n))+'</button></div><h3>'+label+'</h3>'+(compare?'':'<p>'+copy+'</p>')+sequence(n,v)+'</article>'
}
function draw(){
 let a=[];for(let n=1;n<=17;n++){if(!filter||filter===(n<=4?1:n<=10?2:n<=14?3:4))a.push(tile(n,version))}
 $('#grid').innerHTML=a.join('')
}
function state(selector,key,on){$$(selector).forEach(b=>{let val=b.dataset[key]===String(on);b.classList.toggle('active',val);b.setAttribute('aria-pressed',String(val))})}
function focusShot(n,v=variant,step=0){
 current=(n+16)%17+1;variant=v;sub=step
 let d=shot(current,v),l=stages(current,v)
 $('#scene').textContent=id(current)+' / 17    ·    '+d[1]+'    /    '+span(current)
 $('#large').innerHTML=pic(current,v,step)
 $('#desc').textContent=d[2]
 $('#steps').innerHTML=l.length===1?'':(sport(current)?[1,0,2]:l.map((_,i)=>i)).map(i=>'<button data-sub="'+i+'" class="'+(step===i?'active':'')+'">'+l[i][1]+'</button>').join('')
 if(!box.open){player.pause();box.showModal()}
}
function change(v){if(v===version)return;version=v;state('[data-ver]','ver',v);player.src='v7/'+v+'.mp4?v=09';player.load();draw()}
function start(t,v=version,scroll=true){
 if(box.open)box.close();change(v);cover.hidden=true
 player.currentTime=t;player.play().catch(e=>{if(e.name!=='AbortError'){$('#seconds').textContent='Открыть MP4';$('#act').innerHTML='<a href="v7/'+version+'.mp4?v=09">Аниматик ↗</a>'}})
 if(scroll)$('.player').scrollIntoView({block:'center'})
}
$('#marks').innerHTML=shots.slice(0,17).map(([t,name],i)=>'<button data-t="'+t+'" aria-label="Смотреть с кадра '+(i+1)+'" title="'+name+'">'+id(i+1)+'</button>').join('')
$('#pair').innerHTML=tile(16,'A',true)+tile(16,'B',true)
let fromSport=location.hash==='#sport'
if(fromSport){cover.querySelector('img').src='07.webp?v=09';cover.querySelector('img').alt='Точность. Кольцо и титр на разных гранях';cover.querySelector('.play').textContent='Смотреть с 8 с';cover.setAttribute('aria-label','Смотреть спортивный блок')}
cover.onclick=()=>start(fromSport?8:0,version,false)
player.ontimeupdate=()=>{if(!cover.hidden){return}
 let t=player.currentTime,n=shots.slice(0,17).filter(s=>s[0]<=t+.001).length||1
 $('#act').textContent=id(n)+'  /  '+shot(n,version)[1]
 $('#seconds').textContent=tm(t)+' / 45,0 с'
 $$('#marks button').forEach((el,i)=>el.classList.toggle('now',n===i+1))}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 let d=b.dataset
 if(d.t!=null)start(+d.t,d.v||version)
 if(d.ver)start(36.8,d.ver,false)
 if(d.mode){mode=d.mode;for(let el of [$('#grid'),$('#detail'),$('#pair')])el.classList.toggle('mask',mode==='mask');state('[data-mode]','mode',mode)}
 if(d.sel!=null){filter=+d.sel;state('[data-sel]','sel',filter);draw()}
 if(d.open)focusShot(+d.open,d.v,+(d.phase||0))
 if(d.sub!=null)focusShot(current,variant,+d.sub)
})
$('#close').onclick=()=>box.close()
$('#prev').onclick=()=>focusShot(current-1)
$('#next').onclick=()=>focusShot(current+1)
$('#playfrom').onclick=()=>start(sport(current)&&sub===2?(current===10?29.2:shots[current][0]-.67):shots[current-1][0],variant)
box.onclick=e=>{if(e.target===box)box.close()}
document.addEventListener('keydown',e=>{if(box.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();focusShot(current+(e.key==='ArrowRight'?1:-1))}})
draw()
