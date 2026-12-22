const sports=['БОКС','ФУТБОЛ','БАСКЕТБОЛ','БЕГ','ТЕННИС','ХОККЕЙ','САМБО','ДЗЮДО','БОРЬБА','ВОЛЕЙБОЛ','ПЛАВАНИЕ','ВЕЛОСПОРТ','СКЕЙТБОРДИНГ','ЛЁГКАЯ АТЛЕТИКА','ПАДЕЛ','ГАНДБОЛ','ЛЫЖНЫЕ ГОНКИ','СНОУБОРД','ГИМНАСТИКА','ФЕХТОВАНИЕ','РЕГБИ','ТРИАТЛОН','СКАЛОЛАЗАНИЕ','СЁРФИНГ','ФИГУРНОЕ КАТАНИЕ','БАДМИНТОН','НАСТОЛЬНЫЙ ТЕННИС','ГРЕБЛЯ','ПРЫЖКИ В ВОДУ','ММА','ГОЛЬФ','БЕЙСБОЛ','СТРИТБОЛ','ПЛЯЖНЫЙ ВОЛЕЙБОЛ','ВОДНОЕ ПОЛО','БИАТЛОН','СПОРТИВНАЯ АКРОБАТИКА','ТЯЖЁЛАЯ АТЛЕТИКА','КАРАТЭ','БОБСЛЕЙ','ФРИСТАЙЛ','ТХЭКВОНДО','БРЕЙКИНГ','КЁРЛИНГ','ГОРНЫЕ ЛЫЖИ','САПСЁРФИНГ','КОНЬКОБЕЖНЫЙ СПОРТ','ТАНЦЕВАЛЬНЫЙ СПОРТ']
const names=[['АЛЕКСАНДР','САРАЙКИН','МСМК ПО САМБО'],['НИКИТА','КЛЕЦКОВ','ЗМС ПО САМБО']]
function match(c,style,scene,hood){
 let vs=scene===2, win=scene>=3, id=scene===1||scene===4?1:0,s=id?-1:1,mid=588
 block(c,0,0,1176,672,'#030304')
 if(style===0){halo(c,588,360,600,'#34393b');halo(c,588,140,380,'#3a420d')}
 if(style===1){c.save();if(id){c.translate(1176,0);c.scale(-1,1)}c.beginPath();poly(c,vs?[[466,0],[764,0],[655,672],[358,672]]:[[620,0],[1176,0],[1176,672],[551,672]]);c.clip();block(c,0,0,1176,672,lime);c.restore()}
 if(style===2){halo(c,550,450,840,'#42443d');for(let j=0;j<4;j++){c.save();c.strokeStyle='#c8ff0152';c.lineWidth=1.6;c.textAlign='center';c.font='900 169px Geo';c.strokeText(win?'ПОБЕДИТЕЛЬ':vs?'FIGHT THE BALL':names[id][1],588,135+j*162,1160);c.restore()}}
 function person(i,x,y,d){c.save();if(style===1){c.beginPath();poly(c,vs?(i?[[764,0],[1176,0],[1176,672],[655,672]]:[[0,0],[466,0],[358,672],[0,672]]):(i?[[556,0],[1176,0],[1176,672],[625,672]]:[[0,0],[620,0],[551,672],[0,672]]));c.clip()}c.globalCompositeOperation='screen';c.drawImage(i?im.nik:im.alex,hood?0:887,0,887,887,x-d/2,y,d,d);c.restore()}
 if(style===2){halo(c,vs?275:id?870:310,285,368,'#000');if(vs)halo(c,913,285,368,'#000')}if(vs){person(0,style===1?219:268,67,style===1?458:535);person(1,style===1?945:905,67,style===1?458:535)}else person(id,id?873:320,id?80:53,id?586:619)
 let g=c.createLinearGradient(0,440,0,672);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');if(style!==1||vs)block(c,0,440,1176,232,g)
 let ink=style===1?black:white, hi=style===1?black:lime
 if(style===1&&!vs){logos(c,id?1008:168,48,171);txt(c,'FIGHT THE BALL',id?164:1012,80,23,black,900,.14)}else{logos(c,588,52,219,style===1?'black':'white')}
 if(vs){
 txt(c,'VS',style===1?585:539,368,style===2?125:122,hi,900,.15)
 for(let i=0;i<2;i++){let x=i?909:267;txt(c,names[i][0],x,540,32,white,600);txt(c,names[i][1],x,608,67,lime,900,.15,'center',458)}
 }else{
 let x=id?296:880
 if(style===2){block(c,x-275,219,550,244,'#020304e8')}
 if(win){txt(c,'ПОБЕДИТЕЛЬ',x,288,66,hi,900,.13,'center',518);txt(c,names[id][0],x,360,37,ink,500);txt(c,names[id][1],x,434,79,ink,900,.12,'center',515)
 for(let i=0;i<104;i++){let u=rand(i)*1176,y=rand(63+i)*672;if(y>107&&y<487&&u>100&&u<1076)continue;c.save();c.translate(u,y);c.rotate(rand(i+99)*6);block(c,0,0,4+rand(i)*5,3+rand(i+9)*18,i%3?lime:white);c.restore()}}
 else{txt(c,names[id][0],x,294,53,ink,600,.08);txt(c,names[id][1],x,382,89,hi,900,.13,'center',500);txt(c,names[id][2],x,435,23,ink,500)}
 }
 if(style!==1){txt(c,'FIGHT THE BALL',40,56,19,lime,900,.12,'left');txt(c,win?'РЕЗУЛЬТАТ':vs?'ПОЕДИНОК':'ВЫХОД',1136,55,17,white,500,0,'right')}
}
function typeField(c,t,mode){
 const pi=Math.PI,sin=Math.sin,cos=Math.cos
 c.save();c.textAlign='center';c.textBaseline='middle'
 function word(j,k,x,y,a,sz,opacity,highlight){
 if(x<-50||x>2098||y<-12||y>650)return
 c.save();c.translate(x,y);c.rotate(a);c.globalAlpha*=lim(opacity);c.fillStyle=highlight?lime:white;c.font='600 '+sz+'px Geo'
 c.fillText(sports[(j*5+k*11+48000)%sports.length],0,0,sz*5.25);c.restore()}
 const step=Math.floor(t/4)%4,progress=(t%4)/4
 const shape=mode===0?step:mode
 if(!shape){
 for(let f of all){c.save();clip(c,[f]);let rot=[-.5,.32,-.74,-.22,.96,.25,1.08,.16,-.45][f];let [x,y]=faces[f][0];c.translate(x,y);c.rotate(rot);let sz=f%3===0?14:f%3===1?18:22
 for(let k=-30;k<=30;k++){c.font='600 '+sz+'px Geo';let h=(k+42)*6+f,off=(t*65+rand(h)*370)%400
 for(let j=0;j<24;j++){let dx=-1150+j*sz*6+off,dy=k*sz*1.35;if(dx*dx+dy*dy>800*800)continue;c.fillStyle=(j+k+f+64)%13===0?lime:white;c.globalAlpha=(f%3===0?.34:.95)*(.72+sin(k*.32+f+t)*.25);c.fillText(sports[(h+j)%sports.length],-1150+j*sz*6+off,k*sz*1.35,sz*5.6)}}
 c.restore()}
 }else if(shape===1){
 for(let k=-19;k<20;k++)for(let j=-2;j<34;j++){let u=j*70-(t*48)%70,phi=u*.005+t+k*.068,sz=10+3*cos(phi);word(j,k,u,306+k*13+129*sin(phi)+70*cos(.004*u-t*.6),.42*cos(phi),sz,.57+.42*cos(phi+k*.09),cos(phi-t*.2)>.78)}
 }else if(shape===2){
 for(let j=0;j<3;j++){let x=[395,1150,1720][j],y=[260,293,145][j];for(let k=0;k<23;k++){let r=23+((k*18+t*34)%414),n=Math.floor(r/11)+2
 for(let w=0;w<n;w++){let a=tau*w/n+t*.21+.047*k,rr=r+7*sin(4*a+t);let z=sin(.047*r-t*2+j)
 let u=x+rr*cos(a)*1.13,v=y+rr*sin(a)*.73;word(k,w,u,v,a+pi/2,8+z*2,(1-r/476)*(.67+z*.44),z>.55)
 if(k%2===0){c.fillStyle=z>0?lime:white;block(c,u,v+5,2,2,c.fillStyle)}}}}
 }else{
 for(let m=0;m<2;m++)for(let k=0;k<19;k++)for(let j=0;j<54;j++){let a=tau*j/54+t*.32,phi=a*2+t+k*.072,z=cos(phi);let x=460+820*m+(298+107*sin(phi))*cos(a),y=278+154*sin(a)+91*sin(phi)+k*5;word(j,k,x,y,.53*cos(a)+.22*sin(phi),9+z*3,.53+z*.46,z>.61)}
 }
 c.restore()
}
function flatEnd(c,light=false){
 let color=light?black:white
 txt(c,'FIGHT THE BALL',1024,292,131,color,900,.145,'center',1160)
 logos(c,1024,377,430,light?'black':'white')
}
function grad(c,t){
 const a=t*tau/20,phase=lim(.5-.625*Math.cos(a))*2-1,light=phase>0
 const mix=ease((phase+.101)/.202)
 const left=186+115*Math.sin(2*a),right=1860+97*Math.cos(2*a+.6)
 const tilt=330*Math.sin(a+.6)
 // Graphite and lime meet at the edges. Keep the central lockup on a single tone.
 const field=c.createLinearGradient(-40,320+tilt,2088,320-tilt)
 field.addColorStop(0,'#34393b');field.addColorStop(.29,'#121416')
 field.addColorStop(.67,'#090a0b');field.addColorStop(1,'#282c2e')
 block(c,0,0,2048,640,field)
 halo(c,left-150,280+235*Math.cos(a*2),515,'#c8ff0150')
 halo(c,right+130,380-200*Math.cos(a*2),496,'#c8ff013d')
 c.save();c.globalAlpha=mix
 const front=c.createLinearGradient(left-366,320+tilt,right+366,320-tilt)
 front.addColorStop(0,'#0c0d0e');front.addColorStop(.315,lime)
 front.addColorStop(.685,lime);front.addColorStop(1,'#0c0d0e')
 block(c,0,0,2048,640,front)
 c.restore()
 const show=ease((Math.abs(phase)-.095)/.155)
 if(show>0){c.save();c.globalAlpha=show;flatEnd(c,light);c.restore()}
}
function montage(c,t){
 let i=Math.floor(t/1.26)%12,p=(t/1.26)%1
 if(t>16.2){block(c,0,0,2048,640,'#0c0e0d');lock(c,true,1,1);return}
 let cut=i%3,groups=[[[0,1,2],[3,4,5],[6,7,8]],[[0,1,2,3],[4,5],[6,7,8]],[[0,1],[2,3,4],[5,6,7,8]]][cut]
 for(let j=0;j<3;j++){let g=groups[j];c.save();clip(c,g);block(c,0,0,2048,640,j===cut?lime:'#141613')
 let x=[420,1040,1580][j],sz=[844,833,942][j],n=(i+2*j)%6
 if(j!==cut||i%2===0){
 sportPic(c,n,x+(p-.5)*45,365,sz*(1+p*.05));if(j===2&&i%3===0){c.globalCompositeOperation='saturation';block(c,0,0,2048,640,'#777');c.globalCompositeOperation='source-over'}
 if(j===cut)block(c,0,0,2048,640,'#02050492')
 if(j===1&&i%2===0){c.save();c.fillStyle=lime;c.transform(1,0,-.55,1,0,0);for(let z=0;z<4;z++)c.fillRect(840+z*24+p*210,0,9,640);c.restore()}
 }else{
 let a=montage.tile||(montage.tile=document.createElement('canvas'));a.width=960;a.height=640;let b=a.getContext('2d')
 txt(b,['БЕГ','ИГРА','СПОРТ'][cut],480,[285,363,222][cut],[182,166,135][cut],black,900,.14,'center',[385,306,393][cut])
 b.globalCompositeOperation='source-in';sportPic(b,n,479,354,970);c.drawImage(a,[338,1127,1555][cut]-480,0)}
 c.restore()}
 if(i%2===0){let s=['ВКЛЮЧАЙСЯ','В ДВИЖЕНИИ','ИГРАЙ','ТВОЙ ГОРОД','НА ХОДУ','СПОРТ'][Math.floor(i/2)]
 txt(c,s,997+(1-ease(p*5))*500,343,186,lime,900,.12,'center',1310)}
}
function drawWall(c,num,t,mode,rect=false){
 c.save();block(c,0,0,2048,640,'#030404')
 if(num===3&&((mode===0&&t>=12)||mode===4)){
  assembly(c,t)
  if(!rect){c.beginPath();for(let face of faces)poly(c,face);c.rect(0,0,2048,640);c.fillStyle='#030404';c.fill('evenodd')}
  c.restore();return
 }
 if(!rect)clip(c,all)
 if(num===2)montage(c,t)
 if(num===3)typeField(c,t,mode)
 if(num===4)grad(c,t)
 c.restore()
}
