const sections=document.getElementById('catalog-sections');
const onlyVideo=document.getElementById('video-only');
const search=document.getElementById('catalog-search');
const filters=document.getElementById('course-filters');
const count=document.getElementById('result-count');
const courseNames=['Мечта','Первые уверенные шаги','Время больших дорог','Стабильность и глубина','Гармония времени','Своевременность'];
const archiveTask='Предыдущая подборка';
const pinGroups=new Set(['Pinterest','Pinterest · присланные видео']);
const order=['Присланные материалы','Envato','Pinterest','Бесплатные площадки','Pinterest · присланные видео','Другие площадки'];
const targets={'Envato':15,'Pinterest':15,'Бесплатные площадки':10};
const slugs={'Присланные материалы':'reference','Envato':'envato','Pinterest':'pinterest','Бесплатные площадки':'free','Pinterest · присланные видео':'pinterest-video','Другие площадки':'other'};
let activeVideo;
const posters=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  entry.target.poster=entry.target.dataset.poster;
  posters.unobserve(entry.target);
 }
},{rootMargin:'240px'});

function create(tag,value,className){
 const node=document.createElement(tag);
 if(value)node.textContent=value;
 if(className)node.className=className;
 return node;
}

function link(label,url,external=false){
 const a=create('a',label);
 a.href=url;
 if(external){a.target='_blank';a.rel='noopener';}
 return a;
}

for(let n=0;n<=6;n++)filters.append(link(n?'Курс '+n:'Все курсы',n?'#course-'+n:'#all'));
filters.append(link('Pinterest','#pinterest'));

function sourceName(item){
 const url=item.url;
 if(url.includes('pinimg.com')||url.includes('pinterest.com'))return 'Pinterest';
 if(url.includes('pexels.com'))return 'Pexels';
 if(url.includes('pixabay.com'))return 'Pixabay';
 if(url.includes('envato.com'))return 'Envato';
 if(url.includes('adobe.com'))return 'Adobe Stock';
 if(url.includes('pond5.com'))return 'Pond5';
 if(url.includes('lightstock.com'))return 'Lightstock';
 return url?.startsWith('https://')?new URL(url).hostname.replace(/^www\./,''):'Файл';
}

function sourceGroup(item){
 if(item.channel)return item.channel;
 const name=sourceName(item);
 if(item.kind==='Берём'||item.kind==='Есть в материалах')return 'Присланные материалы';
 if(name==='Pinterest')return item.url.includes('pinimg.com')?'Pinterest · присланные видео':'Pinterest';
 if(['Pexels','Pixabay','Mixkit','mixkit.co','coverr.co'].includes(name))return 'Бесплатные площадки';
 if(item.kind==='Референс'||!item.url)return 'Присланные материалы';
 if(name==='Envato')return 'Envato';
 return 'Другие площадки';
}

function currentRows(){
 const hash=location.hash;
 const course=Number(hash.match(/^#course-([1-6])(?:-|$)/)?.[1]);
 const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return [...footage,...footageSupplement].filter(item=>{
   const label=[item.task,item.title,item.kind,item.url,item.note,sourceName(item),sourceGroup(item)].join(' ').toLowerCase();
  return (!course||item.course===course)&&(hash!=='#pinterest'||pinGroups.has(sourceGroup(item)))&&
   (!onlyVideo.checked||item.video)&&terms.every(term=>label.includes(term));
 });
}

function formatTime(seconds){
 return Number.isFinite(seconds)?Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0'):'0:00';
}

function preview(card,item,media){
 const video=create('video');
 video.src=item.video;
 if(item.poster){video.dataset.poster=item.poster;posters.observe(video);}
 video.playsInline=true;
 video.muted=true;
 video.preload='none';
 video.setAttribute('aria-label',item.title);
 media.append(video);
 const bar=create('div','','footage-controls');
 const play=create('button','▶');
 play.type='button';
 const seek=create('input');
 seek.type='range';seek.min='0';seek.max='0';seek.step='0.1';seek.value='0';seek.disabled=true;
 seek.setAttribute('aria-label','Перемотка · '+item.title);
 const time=create('output','0:00 / '+(item.duration||'0:00'));
 const audio=create('button','🔇');
 audio.type='button';
 audio.setAttribute('aria-label','Включить звук · '+item.title);
 const refresh=()=>{
  play.textContent=video.paused?'▶':'❚❚';
  play.setAttribute('aria-label',(video.paused?'Воспроизвести':'Пауза')+' · '+item.title);
  seek.value=String(video.currentTime);
  time.textContent=formatTime(video.currentTime)+' / '+(Number.isFinite(video.duration)?formatTime(video.duration):item.duration||'0:00');
 };
 const failure=()=>{
  if(!card.querySelector('.footage-error'))bar.after(create('small','Превью недоступно. Откройте источник ниже.','footage-error'));
 };
 play.addEventListener('click',()=>video.paused?video.play().catch(failure):video.pause());
 seek.addEventListener('input',()=>{video.currentTime=Number(seek.value);refresh();});
 audio.addEventListener('click',()=>{
  video.muted=!video.muted;
  audio.textContent=video.muted?'🔇':'🔊';
  audio.setAttribute('aria-label',(video.muted?'Включить звук':'Выключить звук')+' · '+item.title);
 });
 video.addEventListener('play',()=>{
  if(activeVideo&&activeVideo!==video)activeVideo.pause();
  activeVideo=video;
  refresh();
 });
 for(const event of ['timeupdate','pause','ended'])video.addEventListener(event,refresh);
 video.addEventListener('durationchange',()=>{
  seek.max=String(Number.isFinite(video.duration)?video.duration:0);
  seek.disabled=!Number.isFinite(video.duration);
  refresh();
 });
 video.addEventListener('error',failure);
 refresh();
 bar.append(play,seek,time,audio);
 card.append(bar);
}

function cardFor(item){
 const card=create('article','','footage-card');
 const url=item.url||item.video;
 const name=sourceName(item);
 const media=create('div','','footage-media');
 card.append(media);
 if(item.video)preview(card,item,media);
 else if(item.poster){
  const img=create('img');
  img.src=item.poster;img.alt=item.title;img.loading='lazy';img.decoding='async';
  const imageLink=link('',url,true);
  imageLink.append(img);media.append(imageLink);
 }else media.append(link('Смотреть на '+name,url,true));
 card.append(create('h5',item.title));
 const info=[item.kind==='Берём'?item.kind:'',item.size,item.duration].filter(Boolean).join(' · ');
 if(info)card.append(create('small',info));
 if(item.channel==='Pinterest')card.append(create('small',item.video?'Видео':'Визуальный референс'));
 if(item.note)card.append(create('small',item.note,'footage-note'));
 const source=create('div','','footage-source');
 source.append(link(name==='Pinterest'&&item.url.includes('pinimg.com')?(item.video?'Pinterest · MP4':'Pinterest · изображение'):item.url?name:'Открыть MP4',url,true));
 card.append(source);
 return card;
}

function grid(items){
 const gallery=create('div','','catalog-cards');
 gallery.append(...items.map(cardFor));
 return gallery;
}

function groupBy(items,key){
 const groups=new Map();
 for(const item of items){
  const label=key(item);
  if(!groups.has(label))groups.set(label,[]);
  groups.get(label).push(item);
 }
 return groups;
}

function taskRank(n,name){
 if(name==='Основа ролика')return 0;
 if(name==='Тест финала')return 1;
 return name===archiveTask?3:2;
}

function addRefinedGroup(task,items){
 const picks=create('section','','catalog-refined');
 picks.id=task.id+'-new';
 picks.append(create('h4','Новая подборка'));
 const sources=groupBy(items,sourceGroup);
 const nav=create('nav','','task-links');
 nav.setAttribute('aria-label','Новые варианты по площадкам');
 for(const label of ['Envato','Pinterest']){
  if(!sources.has(label))continue;
  const href='#'+picks.id+'-'+slugs[label];
  nav.append(link(label,href));
 }
 picks.append(nav);
 for(const label of ['Envato','Pinterest']){
  const rows=sources.get(label);
  if(!rows)continue;
  const source=create('div','','source-group');
  source.id=picks.id+'-'+slugs[label];
  source.append(create('h5',label+' · '+rows.length+'/15'));
  if(label==='Pinterest'){
   const videos=rows.filter(item=>item.video).length;
   source.append(create('p',videos+' видео · '+(rows.length-videos)+' визуальных референсов','task-context'));
  }
  source.append(grid(rows));
  picks.append(source);
 }
 task.append(picks);
}

function courseBlock(n,items){
 const block=create('section','','catalog-course');
 const heading=create('div','','course-heading');
 heading.append(create('h2','Курс '+n+' · '+courseNames[n-1]),link('ТЗ','course-'+n+'-tz.html'));
 block.append(heading);
 const tasks=[...groupBy(items,item=>item.task)].sort(([a],[b])=>taskRank(n,a)-taskRank(n,b));
 const nav=create('nav','','task-links');
 nav.setAttribute('aria-label','Задачи курса '+n);
 for(const [name] of tasks){
  const taskId=Object.entries(footageTasks).find(([,entry])=>entry[0]===n&&entry[1]===name)?.[0];
  if(taskId)nav.append(link(name,'#course-'+n+'-'+taskId));
 }
 if(nav.childElementCount)block.append(nav);
 for(const [name,entries] of tasks){
  if(name===archiveTask){
   const archive=create('details','','catalog-archive');
   archive.append(create('summary','Архив вариантов · '+entries.length),grid(entries));
   if(search.value.trim()||location.hash==='#pinterest')archive.open=true;
   block.append(archive);
   continue;
  }
  const task=create('section','','catalog-task');
  const spec=Object.entries(footageTasks).find(([,entry])=>entry[0]===n&&entry[1]===name);
  if(spec)task.id='course-'+n+'-'+spec[0];
  task.append(create('h3',name==='Основа ролика'?'Выбранные исходники':name));
  const refinement=spec&&footageRefinements[spec[0]];
  if(spec)task.append(create('p',refinement||spec[1][2],'task-context'));
  if(spec?.[0]==='eagle'||spec?.[0]==='eye'){
   const material=spec[0]==='eagle'
    ?link('Металлический золотой орёл на альфе · Envato','https://elements.envato.com/gold-eagle-flying-transition-i-8JSVQNE',true)
    :link('Наш ключевой кадр золотого глаза','assets/course-production/eagle-eye-home-flat.webp',true);
   task.append(material);
  }
  const latest=entries.filter(item=>item.round===2);
  if(latest.length)addRefinedGroup(task,latest);
  const previous=entries.filter(item=>item.round!==2);
  if(!previous.length){block.append(task);continue;}
  const older=refinement?create('details','','catalog-archive'):task;
  if(refinement){
   older.append(create('summary','Предыдущая подборка · '+previous.length));
   older.open=Boolean(search.value.trim()||onlyVideo.checked||location.hash.startsWith('#'+task.id+'-')&&!location.hash.includes('-new'));
  }
  const sources=groupBy(previous,sourceGroup);
  if(spec&&location.hash!=='#pinterest'&&!search.value.trim()&&!onlyVideo.checked){
   for(const label of Object.keys(targets))if(!sources.has(label))sources.set(label,[]);
  }
  const ordered=[...sources].sort(([a],[b])=>order.indexOf(a)-order.indexOf(b));
  if(spec){
   const jump=create('nav','','task-links');
   jump.setAttribute('aria-label','Источники · '+name);
   for(const [label] of ordered)if(targets[label])jump.append(link(label,'#'+task.id+'-'+slugs[label]));
   older.append(jump);
  }
  for(const [label,variants] of ordered){
   const group=create('div','','source-group');
   if(spec)group.id=task.id+'-'+slugs[label];
   const isCandidate=spec&&targets[label];
   if(ordered.length>1||pinGroups.has(label)||isCandidate){
    group.append(create('h4',label+(isCandidate?' · '+variants.length+'/'+targets[label]:'')));
   }
   if(isCandidate&&label==='Pinterest'){
    const videos=variants.filter(item=>item.video).length;
    group.append(create('p',videos+' видео · '+(variants.length-videos)+' визуальных референсов','task-context'));
   }
   if(variants.length)group.append(grid(variants));
   else group.append(create('p','Подходящие варианты пока не подтверждены.','task-context'));
   older.append(group);
  }
  if(refinement)task.append(older);
  block.append(task);
 }
 return block;
}

function update(){
 const selected=location.hash||'#all';
 const active=selected.match(/^#course-[1-6]/)?.[0]||selected;
 for(const a of filters.children){
  if(a.hash===active)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 }
 posters.disconnect();
 activeVideo?.pause();
 activeVideo=undefined;
 sections.replaceChildren();
 const items=currentRows();
 count.textContent=items.length?'':'По этому фильтру ничего не найдено.';
 for(const [n,entries] of groupBy(items,item=>item.course))sections.append(courseBlock(n,entries));
 if(/^#course-[1-6]-/.test(selected))document.getElementById(selected.slice(1))?.scrollIntoView();
}

function csvCell(value){return '"'+String(value).replaceAll('"','""')+'"';}
document.getElementById('download').addEventListener('click',()=>{
 const table=[['Курс','Задача','Футаж','Статус','Размер','Длительность','Источник','Превью']];
 for(const item of currentRows()){
  const full=url=>url?new URL(url,location.href).href:'';
  table.push([item.course,item.task,item.title,item.kind,item.size,item.duration,full(item.url),full(item.video)]);
 }
 const data='\ufeff'+table.map(row=>row.map(csvCell).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));
 const a=create('a');
 a.href=url;a.download='orion-footage.csv';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
});

window.addEventListener('hashchange',update);
onlyVideo.addEventListener('change',update);
search.addEventListener('input',update);
update();
