(()=>{
const data=[
[0,5,'Бокс · Сила','05_Boxing.png','Перчатка занимает грани 1–3. На четвёртой остаётся укрупнённая пыль в расфокусе. «СИЛА» открывается на графите справа, на гранях 5–7.'],
[0,6,'Футбол · Скорость','06_Football.png','Мяч и бутса проходят через грани 5–8 одним слоем. Поворот всего арта на 9,17° против часовой стрелки сохраняет форму стопы. Титр занимает грани 3 и 4.'],
[0,7,'Баскетбол · Точность','07_Basketball.png','Кольцо и мяч остаются вместе на гранях 2–4. На пятой сетка уходит в расфокус. Чёрный титр появляется на серебристой плоскости из граней 6–8.'],
[0,8,'Бег · Выносливость','08_Running.png','Обе ноги видны на гранях 5–8. На девятой остаётся размытое отражение подошвы. Длинный титр раскрывается справа налево на гранях 2–4.'],
[0,9,'Теннис · Реакция','09_Tennis.png','Мяч и струны занимают грани 1–4. Пятая грань ловит лаймовый отблеск. На гранях 6 и 7 проявляется «РЕАКЦИЯ», а на двух верхних уже видно лезвие конька.'],
[0,10,'Коньки · Драйв','10_Ice.png','Титр занимает грани 1–3. На четвёртой ещё видны струны ракетки, на гранях 5–7 уже скользит конёк. Перед разлётом кадр с лезвием сжимается до шестой грани.'],
[1,21,'Боксёр','02a_Boxer.png','Первая вспышка. Свет проявляет силуэт слева на гранях 2–4. Фактура гранита остаётся неподвижной.'],
[1,22,'Перед броском','02b_Shot.png','Во второй вспышке силуэт и мяч появляются справа. Световой слой ограничен гранями 5–7.'],
[1,2,'Боксёр и бегунья','02c_Duo.png','Третья вспышка связывает левую и правую части стены. Проявите оба силуэта на гранях 2–7, сохранив тёмные лица и рисунок стыков.'],
[1,4,'Бегунья в контровом свете','04_Runner.png','За словами «НОВЫЙ ВЗГЛЯД НА СПОРТ» виден фрагмент силуэта. В раскадровке непрозрачность этого слоя составляет 42%.'],
[2,1,'Графитовый гранит','01_Granite.png','Базовая фактура стены. Сохраните положение рисунка во время всех трёх вспышек. Разницу между плитами дают свет и тень на сколах.'],
[2,1,'Сколы камня','01_Rock.png','Фактура отдельных плит и боковых граней. В первом кадре свет идёт по настоящим стыкам маски.'],
[2,4,'Камень и пыль','04_Dust.png','Фон для фразы «НОВЫЙ ВЗГЛЯД НА СПОРТ» и удара фирменного мяча. Тёмная середина оставляет место для надписи.'],
[2,12,'Осколки и спортивные детали','12_Stone.png','Фрагменты этой фактуры видны на плитах в разлёте. При сборке совместите края по девяти граням маски.'],
[2,13,'Удар о гранит','13_Impact.png','Фон удара уже содержит изображение мяча. Отдельный фирменный мяч перекрывает его в точке контакта. При движении проверьте, чтобы в кадре оставался один мяч.'],
[2,14,'Отскок в зал','14_Motion.png','Укрупнённый блик на мяче уходит влево и закрывает склейку с названием шоу.'],
[3,3,'Знак «НаХоду»','03_NaHodu.png','Сохраните пропорции знака. В третьем кадре сначала видно углубление в камне, затем от центра расходится неоновый свет. В финале знак стоит слева.','03_NaHodu.svg'],
[3,13,'Фирменный мяч','13_Ball.webp','Мяч на прозрачном фоне. Используйте единый масштаб по обеим осям. При отскоке траектория уходит влево, в сторону зрителя.'],
[3,15,'Fight the Ball','15_Flags.png','Вариант А. Три плашки собраны для раскадровки по оформлению сайта «НаХоду». Строки горизонтальные. В варианте Б название набрано без плашек.'],
[3,1,'Маска экрана','00_Mask.webp','Цветная схема площадки имеет размер 2048 × 640. Для развёртки 3840 × 1200 координаты умножены на 1,875. В архиве у каждой грани есть отдельная альфа-маска.','Faces.svg']
]
const root=document.querySelector('#arts'), modal=document.querySelector('#artView'),grid=root.querySelector('.artgrid')
const format=n=>String(n).padStart(2,'0'),fno=v=>[21,22].includes(v)?2:v
const tabs=['Все','Спорт','Силуэты','Фактуры и эффекты','Бренд и маска']
const src=f=>'art/'+f
const file=(f,title)=>'<a class="agfile" href="'+src(f)+'" download="'+f+'">'+title+' <span>↓</span></a>'
const textId=i=>'КАДР '+format(fno(data[i][1]))
const dim=f=>window.artSet.dims[f]||''
let active=0,mode=0,order=[],which=0
function draw(g){
 which=g
 root.querySelector('.agfilter').innerHTML=tabs.map((s,j)=>'<button data-group="'+j+'" aria-pressed="'+(j===g)+'" class="'+(j===g?'active':'')+'">'+s+'</button>').join('')
 order=data.map((_,i)=>i).filter(i=>!g||data[i][0]+1===g)
 grid.innerHTML=order.map(i=>{
 let [group,n,name,f,desc,vec]=data[i]
 return '<div class="agcard"><button class="agpic" aria-label="Открыть арт '+name+'" data-art="'+i+'"><img loading="lazy" decoding="async" src="'+src(f)+'" alt="'+name+'"><span>↗</span></button><div class="aginfo"><div><div class="label">'+textId(i)+' &nbsp; / &nbsp; '+dim(f)+'</div><h3><button data-art="'+i+'">'+name+'</button></h3></div>'+file(f,f.split('.').pop().toUpperCase())+'</div></div>'}).join('')
}
function show(i,tab=0){
 active=i;mode=tab
 const [group,num,name,f,copy,vector]=data[i],n=format(num),sport=group===0
 const area=modal.querySelector('.agimage')
 modal.querySelector('.agname').textContent=textId(i)+'   /   '+name
 modal.querySelector('.agdesc').textContent=copy
 modal.querySelector('.agtools').innerHTML=['Арт','В маске','В зале',...(sport?['Схема граней']:[])].map((s,j)=>'<button data-layer="'+j+'" class="'+(tab===j?'active':'')+'" aria-pressed="'+(j===tab)+'">'+s+'</button>').join('')
 let base='<span class="picture"><img alt="'+name+'" src="'+n+'.webp"></span>'
 area.className='agimage'+(tab===1||tab===3?' mask':'')
 if(!tab)area.innerHTML='<img class="agfull" alt="'+name+'" src="'+src(f)+'">'
 else if(tab===3)area.innerHTML='<div class="agmap"><img src="art/'+n+'_Plate.jpg" alt="Развёртка без титра"><img class="agoverlay" src="art/'+n+'_Title.png" alt="Титр"><img class="agoverlay" src="art/Guide.svg" alt="Нумерация граней"></div>'
 else area.innerHTML=base
 modal.querySelector('.aglinks').innerHTML=file(f,'Арт · '+f.split('.').pop().toUpperCase())+(vector?file(vector,'SVG'):'')+(sport?file(n+'_Plate.jpg','Фон без титра')+file(n+'_Title.png','Титр · PNG'):'')
 if(!modal.open){document.querySelector('#film')?.pause();modal.showModal()}
 modal.scrollTop=0
}
function move(k){show(order[(order.indexOf(active)+k+order.length)%order.length],mode===3&&which!==1?0:mode)}
root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.group!=null)draw(+b.dataset.group);if(b.dataset.art!=null)show(+b.dataset.art)})
modal.addEventListener('click',e=>{if(e.target===modal)modal.close();let b=e.target.closest('button');if(!b)return;if(b.dataset.layer!=null)show(active,+b.dataset.layer);if(b.dataset.arrow)move(+b.dataset.arrow);if(b.hasAttribute('data-exit'))modal.close()})
modal.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}})
draw(0)
if(location.hash==='#arts')requestAnimationFrame(()=>root.scrollIntoView({behavior:'instant'}))
})()
