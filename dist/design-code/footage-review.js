const rows=document.getElementById('catalog-rows');
const onlyVideo=document.getElementById('video-only');
const search=document.getElementById('catalog-search');
const filters=document.getElementById('course-filters');
const count=document.getElementById('result-count');

function create(tag,value){
 const node=document.createElement(tag);
 if(value)node.textContent=value;
 return node;
}

for(let n=0;n<=6;n++){
 const a=create('a',n?'Курс '+n:'Все курсы');
 a.href=n?'#course-'+n:'#all';
 filters.append(a);
}

function currentRows(){
 const course=Number(location.hash.replace(/^#course-/,''));
 const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return footage.filter(item=>{
  const label=[item.task,item.title,item.kind,item.url].join(' ').toLowerCase();
  return (!course||item.course===course)&&(!onlyVideo.checked||item.video)&&terms.every(term=>label.includes(term));
 });
}

function update(){
 const selected=location.hash||'#all';
 for(const a of filters.children){
  if(a.hash===selected)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 }
 rows.replaceChildren();
 const items=currentRows();
 count.textContent='Материалов '+items.length+' · с видео '+items.filter(item=>item.video).length;
 for(const item of items){
  const row=rows.insertRow();
  const task=row.insertCell();
  const course=create('a','Курс '+item.course);
  course.href='course-'+item.course+'-tz.html';
  task.append(course,create('small',item.task));
  row.insertCell().append(create('strong',item.title),create('small',[item.kind,item.size,item.duration].filter(Boolean).join(' · ')));
  const player=row.insertCell();
  if(item.video){
   const video=create('video');
   video.src=item.video;
   if(item.poster)video.poster=item.poster;
   video.controls=true;
   video.playsInline=true;
   video.muted=true;
   video.preload='none';
   video.setAttribute('aria-label',item.title);
   video.addEventListener('play',()=>{
    for(const other of rows.querySelectorAll('video'))if(other!==video)other.pause();
   });
   video.addEventListener('error',()=>{
    if(!player.querySelector('small'))player.append(create('small','Откройте источник для просмотра.'));
   });
   player.append(video);
  }else{
   player.append(create('small',item.url.includes('pinterest.com')?'Изображение на Pinterest':'Просмотр на площадке'));
  }
  const source=row.insertCell();
  const url=item.url||item.video;
  const a=create('a',item.url&&!item.url.endsWith('.mp4')?'Карточка':'Открыть MP4');
  a.href=url;
  a.target='_blank';
  a.rel='noopener';
  source.append(a);
 }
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
 a.href=url;
 a.download='orion-footage.csv';
 a.click();
 setTimeout(()=>URL.revokeObjectURL(url),2000);
});

window.addEventListener('hashchange',update);
onlyVideo.addEventListener('change',update);
search.addEventListener('input',update);
update();
