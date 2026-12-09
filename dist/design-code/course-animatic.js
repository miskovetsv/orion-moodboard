if(brief){
 const canvas=$('hall-view'), ctx=canvas.getContext('2d'), scrub=$('seek'), play=$('play'), solo=$('audio');
 const soundtrack=new Audio(solo.src);
 const routes={1:asset+'particles-original.mp4',2:asset+'sparks-original.mp4',3:asset+'orbits-original.mp4',5:legacy+'5-8b07af9d.mp4',6:legacy+'6-bbe39096.mp4'};
 const basePath=routes[course]||legacy+brief.base+'.mp4';
 function media(src){
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=src;return v
 }
 const main=media(basePath), offset=media(basePath), wrap=media(basePath);
 const second=course===1?media(asset+'crystal.mp4'):course===2?media(asset+'graph.mp4'):null;
 const segments=[
  {p:[[20,29],[292,118],[292,252],[20,339]],r:[20,28,272,312]},
  {p:[[292,118],[732,118],[732,252],[292,252]],r:[292,118,440,134]},
  {p:[[732,118],[1004,29],[1004,339],[732,252]],r:[732,28,272,312]}
 ];
 const led=[[277,278,64,102.4],[358,278,25.6,102.4],[397,259,25.6,121.6],[601,259,25.6,121.6],[640,278,25.6,102.4],[680,278,64,102.4]];
 const clip=course<=3?null:[77,215,181,99];
 let time=0, running=false, stamp=0, frame;
 let titleFamily='VariantHouse';
 const cached=new WeakMap();
 const limit=(v,min,max)=>Math.min(max,Math.max(min,v));
 function timing(v,wanted,rate=1){
  if(v.readyState<1)return;
  const edge=Math.max(.2,v.duration-.15), target=((wanted%edge)+edge)%edge;
  v.playbackRate=rate;
  if(!v.seeking&&(!running||Math.abs(v.currentTime-target)>.4)){
   if(Math.abs(v.currentTime-target)>.065)v.currentTime=target
  }
  if(running&&v.paused)v.play().catch(()=>{});
 }
 function fill(src, dest, opacity=1, region=null, contain=false){
  if(!src||opacity<=0)return;
  const copper=course===2&&src===second;
  if('readyState' in src){
   let entry=cached.get(src);
   if(src.readyState>=2&&!src.seeking&&src.videoWidth){
    if(!entry){
     const surface=document.createElement('canvas');
     surface.width=src.videoWidth;surface.height=src.videoHeight;
     entry={surface,context:surface.getContext('2d'),stamp:-1};cached.set(src,entry);
    }
    if(entry.stamp!==src.currentTime){entry.context.drawImage(src,0,0);entry.stamp=src.currentTime}
   }
   if(!entry)return;
   src=entry.surface;
  }
  const w=src.width||src.naturalWidth,h=src.height||src.naturalHeight;
  if(!w||!h||('readyState' in src&&src.readyState<2))return;
  const [x,y,dw,dh]=dest,[ix,iy,iw,ih]=region||[0,0,w,h];
  if(contain){
   const scale=Math.min(dw/iw,dh/ih), width=iw*scale,height=ih*scale;
   ctx.globalAlpha=opacity;ctx.drawImage(src,ix,iy,iw,ih,x+(dw-width)/2,y+(dh-height)/2,width,height);ctx.globalAlpha=1;
   return;
  }
  const ratio=dw/dh, sw=Math.min(iw,ih*ratio), sh=sw/ratio;
  ctx.save();ctx.globalAlpha=opacity;
  if(copper)ctx.filter='grayscale(1) sepia(1) saturate(2.5) hue-rotate(339deg) brightness(.93)';
  ctx.drawImage(src,ix+(iw-sw)*.5,iy+(ih-sh)*.5,sw,sh,x,y,dw,dh);
  ctx.restore();
 }
 function roundedAlpha(t,a,b,d){
  const n=limit(Math.min((t-a)/d,(b-t)/d),0,1);
  return n*n*(3-2*n)
 }
 function type(text,x,y,w,font,opacity,t,lines=1){
  const rows=text.split('|'), size=font*(.96+.04*opacity);
  ctx.save();
  ctx.globalAlpha=opacity;
  ctx.font='400 '+size+'px '+titleFamily+', Arial, sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#ffeed6';ctx.shadowColor='#080504';ctx.shadowBlur=14;
  for(let i=0;i<rows.length;i++)ctx.fillText(rows[i],x,y+(i-(rows.length-1)/2)*size*1.12+(1-opacity)*7,w);
  ctx.restore()
 }
 function number(text,rect,opacity){
  const [x,y,w,h]=rect;
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.globalAlpha=opacity*.64;
  ctx.fillStyle='#ffeed6';
  ctx.textAlign='center';ctx.textBaseline='alphabetic';
  const face='px '+titleFamily+', Arial, sans-serif';
  ctx.font='400 '+h+face;
  const preliminary=ctx.measureText(text);
  const height=preliminary.actualBoundingBoxAscent+preliminary.actualBoundingBoxDescent;
  ctx.font='400 '+(height>0?h*h*1.11/height:h*1.56)+face;
  const ink=ctx.measureText(text);
  const cy=y+h/2+(ink.actualBoundingBoxAscent-ink.actualBoundingBoxDescent)/2;
  const cx=x+w/2+(ink.actualBoundingBoxLeft-ink.actualBoundingBoxRight)/2;
  ctx.fillText(text,cx,cy,w*.96);ctx.restore();
 }
 const lines=[[-155,56,-47,17],[-119,59,-29,9],[-75,54,-10,5],[-31,54,-3,6],[24,54,10,6],[69,53,21,5],[116,54,41,12],[162,58,66,21]];
 function roads(t){
  if(t<14||t>42)return;
  const arrive=limit((t-14)/9,0,1),connection=limit((t-24)/11,0,1),fade=1-limit((t-36)/6,0,1);
  ctx.save();ctx.beginPath();ctx.rect(...segments[1].r);ctx.clip();
  ctx.fillStyle='rgba(12,8,7,'+(arrive*.36*fade)+')';ctx.fillRect(...segments[1].r);
  const points=[];
  lines.forEach(([x,y,a,b],i)=>{
   const startX=512+x,startY=185+y,finishX=512+a,finishY=185+b-19;
   const move=limit(arrive*1.23-i*.027,0,1);
   ctx.beginPath();ctx.moveTo(startX,startY);ctx.quadraticCurveTo(startX,finishY,finishX,finishY);
   ctx.strokeStyle='rgba(213,125,69,'+(.70*move*fade)+')';ctx.lineWidth=1.5;
   ctx.setLineDash([260*move,260]);ctx.stroke();ctx.setLineDash([]);
   const u=(t*.29+i*.147)%1;
   const drawX=(1-u*u)*startX+u*u*finishX,drawY=(1-u)*(1-u)*startY+(1-(1-u)*(1-u))*finishY;
   if(u<move){
    ctx.beginPath();ctx.arc(drawX,drawY,2.1,0,Math.PI*2);ctx.fillStyle='rgba(255,209,147,'+(.9*fade)+')';ctx.fill();
   }
   points.push([finishX,finishY]);
  });
  points.slice(1).forEach(([x,y],i)=>{
   if(connection<i*.115)return;
   ctx.beginPath();ctx.moveTo(...points[i]);ctx.lineTo(x,y);
   ctx.strokeStyle='rgba(244,178,108,'+(.78*connection*fade)+')';ctx.stroke();
   ctx.beginPath();ctx.arc(x,y,1.9,0,Math.PI*2);ctx.fillStyle='rgba(244,192,126,'+(connection*fade)+')';ctx.fill();
  });
  ctx.restore();
 }
 function paint(t){
  const span=brief.duration, fade=limit((t-(span-3))/3,0,1);
  const a=course===1?25:course===2?16:course===4?10:course===5?16:course===6?17:999;
  const b=course===1?35:course===2?26:a+8;
  const v=limit((t-a)/(b-a),0,1);
  const morph=v*v*(3-2*v);
  timing(main,course===6?Math.max(0,t-(span-10)):t*(course===1?.94:1),course===1?.94:1);
  timing(offset,.83*t+5,.83);
  timing(wrap,Math.max(0,t-(span-3)));
  if(second)timing(second,Math.max(0,t-(a+1))*(course===1?.55:.78),course===1?.55:.78);
  const layer=second;
  ctx.fillStyle='#0c0b10';ctx.fillRect(0,0,1024,396);
  function paintPanel(dest,which){
   ctx.fillStyle='#1b1716';ctx.fillRect(...dest);
   if(course===6){
    if(t>=span-10)fill(main,dest,Math.min(1,(t-(span-10))*2)*(1-fade),clip,true);
    return;
   }
   fill(which===1?offset:main,dest,1,clip,course===5);
   if(layer)fill(layer,dest,morph);
   fill(wrap,dest,fade,clip,course===5);
  }
  for(const [i,s] of segments.entries()){
   ctx.save();ctx.beginPath();for(const [x,y] of s.p)ctx.lineTo(x,y);ctx.closePath();ctx.clip();
   paintPanel(s.r,i);ctx.restore();
   ctx.strokeStyle='#c3987336';ctx.stroke()
  }
  led.forEach((rect,i)=>{paintPanel(rect,i===0||i===5?1:0);ctx.strokeStyle='#b594706a';ctx.strokeRect(...rect)});
  if(course===3)roads(t);
  const label=brief.labels.filter(([a,b])=>t>=a&&t<b).at(-1);
  if(label){
   const [start,end,txt]=label,opacity=roundedAlpha(t,start,end,1.9);
   if(opacity){
    ctx.save();ctx.globalAlpha=.38*opacity;
    const g=ctx.createRadialGradient(512,185,10,512,185,210);
    g.addColorStop(0,'#090605');g.addColorStop(1,'#09060500');ctx.fillStyle=g;ctx.fillRect(295,119,435,132);ctx.restore();
    if(course===2){
     ctx.save();ctx.globalAlpha=.68*opacity;ctx.strokeStyle='#e7b384';ctx.fillStyle='#ffcc97';
     for(const [x,y,dir] of [[342,205,1],[677,165,-1]]){
      const step=32*opacity;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dir*step,y-13);ctx.lineTo(x+dir*(step+19),y-13);ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,2.4,0,Math.PI*2);ctx.fill();
     }
     ctx.restore();
    }
    if(/^\d+$/.test(txt)){
     number(txt,segments[1].r,opacity);number(txt,led[0],opacity);number(txt,led[5],opacity);
    }else type(txt,512,185,328,txt.length>19?23:33,opacity,t);
   }
  }
  if(t>a&&t<b&&course<=2){
   ctx.fillStyle='#ebc097';ctx.font='13px Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Место морфа · черновой переход',512,28);
  }
  if(course===6&&t<span-10){ctx.fillStyle='#ebc097';ctx.font='13px Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Футаж комет подбирается',512,28)}
  scrub.value=t;
  $('counter').value=ts(Number(scrub.value))+' / '+ts(Number(scrub.max));
 }
 function seek(to){
  time=limit(to,0,brief.duration);if(Number.isFinite(soundtrack.duration))soundtrack.currentTime=Math.max(0,Math.min(time,soundtrack.duration-.01));paint(time)
 }
 function stop(){
  running=false;play.textContent='Смотреть со звуком';cancelAnimationFrame(frame);soundtrack.pause();
  for(const v of [main,offset,wrap,second].filter(Boolean))v.pause();
 }
 function tick(now){
  if(!running)return;
  if(stamp)time+=(now-stamp)/1000;
  stamp=now;
  if(soundtrack.ended||soundtrack.currentTime>=brief.duration||time>=brief.duration){time=brief.duration;stop();paint(time);return}
  if(!soundtrack.paused&&soundtrack.readyState>=2)time=Math.min(soundtrack.currentTime,brief.duration);
  paint(time);frame=requestAnimationFrame(tick)
 }
 play.addEventListener('click',()=>{
  if(running){stop();return}
  if(time>=brief.duration)seek(0);
  running=true;solo.pause();stamp=0;play.textContent='Пауза';
  if(soundtrack.ended)soundtrack.currentTime=0;
  soundtrack.play().catch(()=>{});frame=requestAnimationFrame(tick)
 });
 scrub.max=brief.duration;
 scrub.addEventListener('input',()=>seek(Number(scrub.value)));
 solo.addEventListener('play',stop);
 soundtrack.addEventListener('loadedmetadata',()=>paint(time));
 document.fonts.load('400 28px VariantHouse').then(()=>paint(time)).catch(()=>{});
 let previewFont;
 $('title-font-file').addEventListener('change',async event=>{
  const file=event.target.files?.[0];
  if(!file)return;
  try{
   const next=await new FontFace('VariantHousePreview',await file.arrayBuffer()).load();
   if(previewFont)document.fonts.delete(previewFont);
   document.fonts.add(next);previewFont=next;titleFamily='VariantHousePreview';
   $('title-font-status').textContent='Шрифт применён к титрам в этом аниматике.';
   paint(time);
  }catch{
   $('title-font-status').textContent='Файл шрифта не открылся.';
  }
 });

 for(const t of (course===1?[0,11,19,...brief.cuts]:[0,...brief.cuts])){const b=el('button',ts(t));b.type='button';b.addEventListener('click',()=>seek(t));$('jumps').append(b)}
 for(const v of [main,offset,wrap,second].filter(Boolean))for(const e of ['loadeddata','seeked'])v.addEventListener(e,()=>{if(!running)paint(time)});
 paint(0)
}
