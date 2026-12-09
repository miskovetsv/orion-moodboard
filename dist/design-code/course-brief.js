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
$('tabs').append(link('Футажи','footage-review.html'+(course?'#course-'+course:'')));
if(!brief){
 for(let n=1;n<=6;n++){const box=el('article');box.className='box';const b=briefs[n-1];box.append(el('h3',n+' · '+b.name),el('p',production[n-1].headline),articleLink('Открыть ТЗ',n));$('index-courses').append(box)}
 const match=location.hash.match(/^#c([1-6])$/);if(match)location.replace('course-'+match[1]+'-tz.html');
}
const tech=$('tech-content');
if(tech)tech.innerHTML='<div class="tablewrap"><table><thead><tr><th>Поверхность</th><th>Растр</th><th>Формат при 25 fps</th></tr></thead><tbody><tr><td>Три стены</td><td>11 444 × 848</td><td>MOV / HAP, progressive, квадратный пиксель</td></tr><tr><td>LED 1 и 6</td><td>640 × 1024</td><td>MOV / DXV3, широкие арки</td></tr><tr><td>LED 2 и 5</td><td>256 × 1024</td><td>MOV / DXV3, тотемы</td></tr><tr><td>LED 3 и 4</td><td>256 × 1216</td><td>MOV / DXV3, сверить пропорции с техслужбой</td></tr></tbody></table></div><p>Файлы стен и сцены выводятся синхронно. Номер курса – на центральной стене и LED №1 и №6.</p><div class="schemes"><div><figure><img src="assets/courses-tz/wall.webp" alt="Развёртка трёх стен"><figcaption>Развёртка трёх стен</figcaption></figure><figure><img src="assets/course-production/hall-venue.webp" alt="Фотография зала Orion Hall"><figcaption>Фото зала из материалов проекта</figcaption></figure></div><div><figure><img src="assets/courses-tz/stage.webp" alt="Маска сценических LED"><figcaption>Маска сценических экранов</figcaption></figure><figure><img src="assets/courses-tz/layout.webp" alt="Нумерация сценических экранов"><figcaption>Схема размещения №1–6</figcaption></figure></div></div><p><a href="https://drive.google.com/file/d/1VGdWHzip2E3hsvHAUO51Uxnf97IGKRbx/view">Маска стен 1:1</a> · <a href="https://drive.google.com/file/d/1pgd3JFDkntx-ehRhiFYlylyAS5-lufl1/view">Маска сцены</a> · <a href="https://drive.google.com/file/d/1_1_oyaNakfnpifMT0BoGKsU8TFtlpk6S/view">Схема сцены</a> · <a href="https://docs.google.com/document/d/1buAqSsT0Qv54XbfyidxWIJqs3y7941POg-jSJtb2m0Q/edit">Техкарта Orion</a></p>';
const pins={
 eagle:[['Золотой орёл в полёте, Pinterest','https://www.pinterest.com/pin/656047870753754803/']]
};
const publicSources=[
 [['Серебристые частицы · исходный MP4','https://v1.pinimg.com/videos/mc/720p/80/76/f9/8076f9ee8cf3f7738b8ac6d3ac2c046f.mp4'],['Кристалл · исходный MP4','https://v1.pinimg.com/videos/iht/expMp4/ed/42/5c/ed425c31dd9d8e7c58c0a1f59d0c1bc3_720w.mp4']],
 [['«Искры» · исходный MP4','https://v1.pinimg.com/videos/mc/720p/98/03/13/980313461527bc6a0a2541276091879a.mp4']],
 [['Медные орбиты · исходный MP4','https://v1.pinimg.com/videos/mc/720p/c8/6b/8c/c86b8ccd25f0abb7e5a89caacb3f6562.mp4']],
 [['Золотая геометрия, вариант 1 · исходный MP4','https://v.pinimg.com/videos/mc/720p/cc/c6/29/ccc6298134befb316d7f9c198c528f4c.mp4']],
 [['Деревянные блоки, вариант 10 · Envato','https://app.envato.com/search/stock-video/8b07af9d-0de3-4983-a966-020efb88aeea'],['Посмотреть вариант 10 в зале',legacy+'5-8b07af9d.mp4']],
 []
];
const finding=[
 [['Формулы на прозрачном фоне · Envato','https://elements.envato.com/math-loop-X6QELWX'],['Формулы с альфой · 4K Envato','https://elements.envato.com/math-formulas-falling-slowly-loop-alpha-v4-V2PXZNH']],
 [['Золотой 4K-граф · Envato','https://elements.envato.com/gold-plexus-background-4k-N9E5TLL'],['Сеть узлов и линий · Lightstock','https://www.lightstock.com/videos/yellow-network-plexus-animation-looped-seamless-node-connection-line']],[],[],[],
 [['Золотой город со световыми следами · Adobe Stock','https://stock.adobe.com/video/futuristic-city-skyline-with-golden-light-trails/1953041419'],['Золотая планета · Envato','https://elements.envato.com/clean-abstract-golden-particle-earth-VGEFBKD'],['Цветок жизни · Pond5','https://www.pond5.com/stock-footage/item/310313968-video-animation-gold-flower-life-sacred-geometry-loop-footag'],['Золотые искры, вариант 2 · проверить для финала',legacy+'6-bbe39096.mp4'],['Золотые искры · карточка Envato','https://app.envato.com/search/stock-video/bbe39096-c5d7-4d85-93fe-b5e54e7d9e9f']]
];
const seekMaterial=[
 'Опционально – футаж летящих формул с альфой. Проверить на серебристых частицах и в стыке с кристаллом.',
 'Нужен объёмный граф с более спокойным движением. Сравнить готовый медно-золотой граф и моушн-сеть.',
 'Световые линии и связи можно собрать в моушне. Для сравнения – варианты графа курса 2.',
 'Нужны золотой орёл в полёте и золотой глаз крупным планом. Подобрать готовые планы или сделать тест генерации.',
 'Нужны часовые механизмы в золоте и латуни. Компас и песочные часы – варианты продолжения.',
 'Футажи комет и сплетения хвостов ещё выбираем. В превью доступен только кандидат для последних 10 секунд.'
];
function materialList(where,items){
 const ul=el('ul');
 for(const [label,url] of items){const li=el('li');li.append(link(label,url));ul.append(li)}
 where.append(ul);
}
if(brief){
 const briefTasks=production[course-1];
 $('title').textContent=course+'. '+brief.name;
 $('phrase').textContent=brief.phrase;
 $('summary').textContent=briefTasks.headline;
 const titles=$('titles');
 const rows=el('tbody');
 for(const [i,[start,end,caption]] of brief.labels.entries()){
  const row=el('tr');
  row.append(el('td',ts(start)+'–'+ts(Math.min(end,brief.labels[i+1]?.[0]??end))),el('td',caption.replaceAll('|',' ')));
  rows.append(row);
 }
 const table=el('table');table.setAttribute('aria-label','Точные тексты титров');const head=table.createTHead().insertRow();head.append(el('th','Время'),el('th','Текст на экране'));table.append(rows);
 titles.append(el('h3','Титры в кадре'),table);

 $('audio').src=asset+'sound-'+course+'.ogg';
 $('full-audio').append(link('Голос и музыка · дорожка превью',asset+'sound-'+course+'.ogg'),document.createTextNode(' · '),link('Оригинальные WAV · Яндекс Диск','https://disk.yandex.ru/d/nF-CTEXWrctpIw'));
 for(const [label,body,question] of briefTasks.steps){
  const li=el('li'), ask=el('p',question);ask.className='question';
  li.append(el('strong',label),el('p',body),ask);$('steps').append(li)
 }
 for(const [label,url] of publicSources[course-1]){
  const li=el('li');li.append(link(label,url));$('materials').append(li)
 }
 if(course===6)$('materials').append(el('li','Основной футаж комет пока не выбран.'));
 const requiredFont=el('li');requiredFont.append(link('Шрифт титров · Copyright House Industries','https://vseshrifty.ru/fonts/copyright-house-industries'));
 if(course!==4){
  const localFont=el('details'), label=el('label','Файл шрифта '), input=el('input');
  input.id='title-font-file';input.type='file';input.accept='.ttf,.otf,.woff,.woff2';
  label.append(input);
  const state=el('p');state.id='title-font-status';state.setAttribute('role','status');
  localFont.append(el('summary','Подключить шрифт для локального просмотра'),label,state);
  requiredFont.append(localFont);
 }
 $('materials').append(requiredFont);
 const road=el('li');road.append(link('Озвучка и музыка · Яндекс Диск','https://disk.yandex.ru/d/nF-CTEXWrctpIw'));$('materials').append(road);
 $('research').append(el('p',seekMaterial[course-1]));
 if(finding[course-1].length)materialList($('research'),finding[course-1]);
 if(course===3)$('research').append(link('Кандидаты на граф и связи','course-2-tz.html#assets'));
 const key={2:'graph',4:'eagle',5:'clock',6:'comets'}[course];
 if(key){
  const r=research[key];
  for(const [field,title] of [['env','Envato'],['other','Другие площадки']]){
   const list=el('ol'),d=el('details');d.append(el('summary',title+' · '+r[field].length+' кандидатов'));
   for(const item of r[field]){const li=el('li');li.append(link(item.title,item.url));if(item.size||item.d)li.append(el('small',' · '+[item.size,item.d].filter(Boolean).join(' · ')));list.append(li)}
   d.append(list);$('research').append(d)
  }
  const pList=el('details');const found=pins[key]||[];
  pList.append(el('summary','Pinterest · '+found.length+' проверенных ссылок'));
  if(found.length)materialList(pList,found);
  pList.append(el('p','Подборка дополняется.'));
  $('research').append(pList)
 }
 if(course===1)$('refs').append(figure(asset+'formulas-reference.webp','Присланный референс летящих формул'));
 if(course===2){
  materialList($('refs'),[['Присланный анимированный граф · исходный MP4','https://v1.pinimg.com/videos/mc/720p/e4/83/6f/e4836fda87159264c3498aef4ba0b686.mp4']]);
  for(let i=1;i<=5;i++)$('refs').append(figure(asset+'graph-ref-'+i+'.webp',['Узлы','Перспектива','Соединения','Уровни','Слои данных'][i-1]));
 }
 if(course===4){
  for(const [n,t] of [[1,'Геометрия'],[2,'Преломления'],[3,'Раскрытие золотой формы']])$('four-frames').append(figure(asset+'course4-frame-'+n+'.webp',t));
  $('refs').append(figure(asset+'eagle-flight-source.webp','Исходный кадр · 00:07,2'),figure(asset+'eagle-flight-plates.webp','Золотой орёл вместо фигуры · полный план'));
  const returnScene=el('h3','Возвращение домой');
  const returnFrames=el('div');returnFrames.className='wide-frames';
  for(const [file,caption] of [['eagle-eye-home-flat.webp','Глаз орла крупным планом · фасад дома в отражении'],['eagle-home-arrival-flat.webp','Общий план · орёл летит к дому с фотографии']]){
   const src=asset+file,frame=figure(src,caption),image=frame.querySelector('img'),full=link('',src);
   frame.className='wide-frame';full.setAttribute('aria-label',caption);image.before(full);full.append(image);returnFrames.append(frame);
  }
  $('reference-section').append(returnScene,returnFrames);
 }
 if(course===5)$('refs').append(figure(asset+'clock-concept.webp','Деревянные блоки и часовой механизм'));
 if(course===6)$('refs').append(figure(asset+'comets-concept.webp','Кометы · референс фактуры и сплетения'));
 if(!$('refs').childElementCount)$('reference-section').remove();
}
