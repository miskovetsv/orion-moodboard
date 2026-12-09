const asset='assets/course-production/';
const legacy='assets/courses-motion-v2/';
const $=id=>document.getElementById(id);
const course=Number(document.body.dataset.course);
const brief=briefs[course-1];
function el(tag,txt){const n=document.createElement(tag);if(txt)n.textContent=txt;return n}
function link(label,url){const a=el('a',label);a.href=url;return a}
function articleLink(label,n){return link(label,'course-'+n+'-tz.html')}
function ts(t){const s=Math.floor(t);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function appendList(where,items){const ul=el('ul');for(const item of items)ul.append(el('li',item)); where.append(ul)}
function figure(src,caption){const fig=el('figure'),img=el('img');img.src=src;img.alt=caption;img.loading='lazy';fig.append(img,el('figcaption',caption));return fig}
for(let n=1;n<=6;n++){const a=articleLink('Курс '+n,n);if(n===course)a.setAttribute('aria-current','page');$('tabs').append(a)}
if(!brief){
 for(let n=1;n<=6;n++){const box=el('article');box.className='box';const b=briefs[n-1];box.append(el('h3',n+' · '+b.name),el('p',b.summary),articleLink('Открыть ТЗ',n));$('index-courses').append(box)}
 const match=location.hash.match(/^#c([1-6])$/);if(match)location.replace('course-'+match[1]+'-tz.html');
}
const tech=$('tech-content');
if(tech)tech.innerHTML='<div class="tablewrap"><table><thead><tr><th>Поверхность</th><th>Растр</th><th>Формат при 25 fps</th></tr></thead><tbody><tr><td>Три стены</td><td>11 444 × 848</td><td>MOV / HAP, progressive, квадратный пиксель</td></tr><tr><td>LED 1 и 6</td><td>640 × 1024</td><td>MOV / DXV3, широкие арки</td></tr><tr><td>LED 2 и 5</td><td>256 × 1024</td><td>MOV / DXV3, тотемы</td></tr><tr><td>LED 3 и 4</td><td>256 × 1216</td><td>MOV / DXV3, сверить пропорции с техслужбой</td></tr></tbody></table></div><p>Все файлы курса стартуют одновременно и имеют одинаковое число кадров. На LED №1 и №6 дублируем номер с центральной стены. №2–5 продолжают фактуру.</p><div class="schemes"><div><figure><img src="assets/courses-tz/wall.webp" alt="Развёртка трёх стен"><figcaption>Развёртка трёх стен</figcaption></figure><figure><img src="assets/course-production/hall.webp" alt="Фотография Orion Hall"><figcaption>Зал Orion Hall. Фото из проекта ТТТ</figcaption></figure></div><div><figure><img src="assets/courses-tz/stage.webp" alt="Маска сценических LED"><figcaption>Маска сценических экранов</figcaption></figure><figure><img src="assets/courses-tz/layout.webp" alt="Нумерация сценических экранов"><figcaption>Схема размещения №1–6</figcaption></figure></div></div><p><a href="https://drive.google.com/file/d/1VGdWHzip2E3hsvHAUO51Uxnf97IGKRbx/view">Маска стен 1:1</a> · <a href="https://drive.google.com/file/d/1pgd3JFDkntx-ehRhiFYlylyAS5-lufl1/view">Маска сцены</a> · <a href="https://drive.google.com/file/d/1_1_oyaNakfnpifMT0BoGKsU8TFtlpk6S/view">Схема сцены</a> · <a href="https://docs.google.com/document/d/1buAqSsT0Qv54XbfyidxWIJqs3y7941POg-jSJtb2m0Q/edit">Техкарта Orion</a> · <a href="https://www.tttpro.ru/project/mnogofunktsionalnye-zaly/orion-hall/">Источник фото</a></p>';
if(brief){
 $('title').textContent=course+'. '+brief.name;
 $('phrase').textContent=brief.phrase;
 $('summary').textContent=brief.summary;
 $('story').textContent=brief.story;
 $('length').textContent='Луп '+brief.duration+' с · '+brief.duration*25+' кадров при 25 fps';
 $('audio').src=asset+'sound-'+course+'.ogg';
 const aid=audioLinks[course-1];
 $('full-audio').append(link('Оригинальная дорожка целиком',aid?'https://chatgpt.com/library?file_id='+aid+'&account_id=personal':'https://disk.yandex.ru/d/nF-CTEXWrctpIw'));
 $('sound-cue').textContent=audioCues[course-1];
 for(const [t,line] of brief.events){const tr=el('tr');tr.append(el('td',ts(t)),el('td',line));$('events').append(tr)}
 appendList($('tasks'),brief.tasks);
 for(const [label,url] of brief.links){const li=el('li');li.append(link(label,url));$('materials').append(li)}
 const key={2:'graph',4:'eagle',5:'clock',6:'comets'}[course];
 if(key){
  const r=research[key];
  for(const [field,title] of [['env','Envato'],['other','Другие площадки']]){
   const list=el('ol'),d=el('details');d.append(el('summary',title+' · '+r[field].length+' кандидатов'));
   if(field==='env')d.open=true;
   for(const item of r[field]){const li=el('li');li.append(link(item.title,item.url));if(item.size||item.d)li.append(el('small',' · '+[item.size,item.d].filter(Boolean).join(' · ')));if(field==='other')li.append(el('small',/pexels|pixabay|mixkit/.test(item.url)?' · бесплатный сток':' · проверить лицензию и стоимость'));list.append(li)}
   d.append(list);$('research').append(d)
  }
  $('research').append(el('p','Референсы выбираются. Отбор – по глубине и движению, затем по разрешению и длине. При равном качестве берём более свежую работу. Pinterest: конкретные пины ещё проверяются.'));
 }
 if(course===2){for(let i=1;i<=5;i++)$('refs').append(figure(asset+'graph-ref-'+i+'.webp',['Узлы и кластеры','Перспектива и глубина','Соединения и направление','Объёмные уровни','Слои данных'][i-1]));}
 if(key&&illustrated.includes(key))$('refs').append(figure(asset+key+'-concept.webp','Концепт для выбора образа'));
}
