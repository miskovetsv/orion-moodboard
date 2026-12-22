const lime='#c8ff01', white='#f7f7f3', black='#111212', tau=Math.PI*2
const faces=[[[0,349],[20,173],[308,0]],[[0,349],[308,0],[310,640]],[[310,640],[308,0],[865,108]],[[310,640],[865,108],[995,486]],[[995,486],[865,108],[1238,20]],[[995,486],[1238,20],[1572,634]],[[1572,634],[1238,20],[1656,331]],[[1656,331],[1238,20],[2048,137]],[[1656,331],[2048,137],[2048,357]]]
const all=[0,1,2,3,4,5,6,7,8],lim=x=>Math.max(0,Math.min(x,1)),ease=x=>lim(x)**2*(3-2*lim(x)),rand=i=>(Math.sin(i*348.634+3819)*9382.57%1+1)%1
const im={},loadImages=async names=>Promise.all(Object.entries(names).map(async([k,url])=>{let m=new Image();m.src=url;await m.decode();im[k]=m}))
function poly(c,p){c.moveTo(...p[0]);for(let a of p.slice(1))c.lineTo(...a);c.closePath()}
function clip(c,ids){c.beginPath();for(let i of ids)poly(c,faces[i]);c.clip()}
function block(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function halo(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');block(c,x-r,y-r,r*2,r*2,g)}
function txt(c,s,x,y,size,color=white,w=800,slant=0,align='center',max=3000){c.save();c.translate(x,y);c.transform(1,0,-slant,1,0,0);c.font=w+' '+size+'px Geo';c.textAlign=align;c.fillStyle=color;let ratio=Math.min(1,max/c.measureText(s).width);c.scale(ratio,1);c.fillText(s,0,0);c.restore()}
function sportPic(c,n,x,y,s){c.drawImage(im.sports,512*(n%3)+2,Math.floor(n/3)*512+2,508,508,x-s/2,y-s/2,s,s)}
// Tint only the alpha of the approved artwork. Some mobile canvases ignore ctx.filter.
const brandInk=new Map()
function monoLogo(k,dark){
 const id=k+(dark?'-ink':'-paper')
 if(brandInk.has(id))return brandInk.get(id)
 const src=im[k],w=k==='n'?950:1200,h=Math.round(w*(k==='n'?489/950:455.77/2301.42))
 const layer=typeof document==='undefined'?createCanvas(w,h):document.createElement('canvas')
 layer.width=w;layer.height=h
 const ctx=layer.getContext('2d')
 ctx.drawImage(src,0,0,w,h)
 ctx.globalCompositeOperation='source-in'
 ctx.fillStyle=dark?black:white
 ctx.fillRect(0,0,w,h)
 ctx.globalCompositeOperation='source-over'
 brandInk.set(id,layer)
 return layer
}
function logo(c,k,x,y,w,color='white'){
 const partner=k==='n'||k==='r'
 const m=partner?monoLogo(k,color==='black'):im[k]
 const h=w*(k==='r'?455.77/2301.42:k==='n'?489/950:k==='flags'?794/760:1)
 c.drawImage(m,x-w/2,y-h/2,w,h)
}
function logos(c,x,y,w,color='white'){logo(c,'n',x-w*.29,y,w*.43,color);logo(c,'r',x+w*.30,y,w*.445,color);txt(c,'×',x,y+w*.022,w*.07,color==='white'?white:black,300)}
function lock(c,flag,show,logosIn){
 c.save();c.globalAlpha*=show
 if(flag)logo(c,'flags',1275,222,279);else{txt(c,'FIGHT',1275,226,137,lime,900,.15);txt(c,'THE BALL',1275,329,128,lime,900,.15)}
 c.globalAlpha*=logosIn;logos(c,463,237,538)
 txt(c,'новый формат событий',1282,414,40,white,400,0,'center',458);c.restore()
}
const pack={n:'v7/nahodu.png',r:'kit/RU_WHITE.svg',flags:'v7/flags.png',ball:'art/13_Ball.webp',sports:'v7/sports.webp',rock:'v7/rock.webp',skate:'v7/skate.webp'}
function edge(c,i,j,a,t){let p=faces[i][j],q=faces[i][(j+1)%3];c.save();c.globalAlpha*=lim(a);c.beginPath();c.moveTo(...p);for(let n=1;n<80;n++){let f=n/80;c.lineTo(p[0]+(q[0]-p[0])*f+rand(n)*4-2,p[1]+(q[1]-p[1])*f+rand(n*5)*5-2)}c.lineTo(...q);c.shadowColor=lime;c.lineWidth=5;c.strokeStyle='#c8ff01';c.shadowBlur=17;c.stroke();c.lineWidth=1.5;c.strokeStyle='white';c.shadowBlur=6;c.stroke();let h=(t*.58+i*.2)%1;halo(c,p[0]+(q[0]-p[0])*h,p[1]+(q[1]-p[1])*h,22,'#eeff79');c.restore()}
function rock(c){block(c,0,0,2048,640,'#050506');c.save();c.globalAlpha=.53;c.drawImage(im.rock,0,-90,2048,820);c.restore();for(let i of all){c.save();clip(c,[i]);let g=c.createLinearGradient(...faces[i][0],...faces[i][1]);g.addColorStop(0,'#000000b8');g.addColorStop(1,i%2?'#b9bdc324':'#12181da8');block(c,0,0,2048,640,g);c.restore()}}
function dust(c,t,rush){c.save();c.globalCompositeOperation='lighter';for(let i=1;i<470;i++){let a=tau*rand(i),b=rand(i+567);let d=rush?75+Math.pow(t,.69)*(200+b*1310):100+1100*b;let x=1086+Math.cos(a)*d,y=280+Math.sin(a)*d*.67+(rush?120*t*t:18*Math.sin(a*20+t));let l=rush?(1-t)*b*18:0;c.globalAlpha=(rush?1:.4)*rand(103+i);c.strokeStyle=i%4?'#e1e9e9':lime;c.lineWidth=rush?b*b*5+1:b*2+1;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l+2,y+Math.sin(a)*l+1);c.stroke()}c.restore()}
function opening(c,t,b=false){
 c.save();block(c,0,0,2048,640,'black');clip(c,all);rock(c)
 if(t<29){let i=Math.max(0,Math.floor((t-8)/3.5)),p=t-8-3.5*i,side=i%2,group=side?[4,5,6]:[0,1,2,3]
 c.drawImage(im['m'+i],0,0,2048,640)
 let s=625+21*ease(p/1.5),x=[428,1260,400,1300,425,1195][i]
 c.save();clip(c,i===1?[4,5,6,7,8]:group);c.globalAlpha=1-ease((p-1.05)/.23);c.beginPath();c.rect(0,0,2048,640);c.clip();block(c,0,0,2048,640,'#121315');sportPic(c,i,x,[348,378,380,386,356,370][i],s);c.restore()
 if(p<1.53)edge(c,side?4:3,side?0:1,1-ease((p-1.22)/.31),p)
 if(p>3.18){c.save();c.globalAlpha=ease((p-3.18)/.32);clip(c,i===5?[0,1,2,3,4,6,7,8]:side?[0,1,2,3]:[4,5,6,7,8]);rock(c);c.restore()}
 }else{
 let show=1-ease((t-35.28)/.68)
 if(show>0){
 c.save();c.globalAlpha=show
 const arr=[ [5,-1,1250,327,0],[2,0,455,347,.62],[6,2,1460,402,1.14],[3,3,703,544,1.56],[1,1,226,425,2.01],[7,4,1740,436,2.35],[4,5,982,323,2.8],[0,2,112,149,3],[8,1,1900,115,3.18] ]
 for(let [k,n,x,y,delay] of arr){let a=k===5?1:ease((t-29-delay)/.39);if(!a)continue;c.save();clip(c,[k]);c.globalAlpha*=a
 let s=[356,558,678,582,532,648,638,828,452][k]
 if(n===-1)c.drawImage(im.m5,0,0,2048,640);else{sportPic(c,n,x,y,s);block(c,0,0,2048,640,k===0||k===8?'#0c111782':'#0c11172a')}
 c.restore();if(a>0&&t-29-delay<1.15)edge(c,k,0,a*(1-ease((t-29-delay-.37)/.75))*(k===5?ease(t-29):1)*.96,t)}
 c.restore()}
 if(t<37.5){let d=t-34.75;let m=Math.exp(-Math.abs(d)*3);if(m>.01)for(let i of all)edge(c,i,0,m,t);halo(c,1086,279,730,'rgba(200,255,1,'+m*.88+')')
 if(d>=0&&d<=1.4)dust(c,d/1.4,true)
 if(t>33&&t<37.4){let size=d<0?366+1360*Math.pow(lim(-d/1.75),2.6):366+1700*Math.pow(lim(d/2.5),2.55)
 c.save();c.globalAlpha=ease((t-33)/.31)*(1-ease((t-36.72)/.6));c.translate(1086,277);c.rotate(d*.25);c.shadowColor='#d7ff21';c.shadowBlur=12+m*58;c.drawImage(im.ball,-size/2,-size/2,size,size);c.restore();if(d>0)block(c,0,0,2048,640,'rgba(245,255,194,'+(Math.exp(-d*10)*.9)+')')}
 }
 dust(c,t,false)
 if(t>=36.8){let end=1-ease((t-43.4)/1.28);lock(c,!b,ease((t-36.8)/.76)*end,ease((t-37.7)/.74));if(t>44)block(c,0,0,2048,640,'rgba(0,0,0,'+(.87*ease(t-44))+')')}
 }
 c.restore()
}
function place(c,img){
 const to=[[78,241],[103,186],[208,127],[186,346],[392,153],[455,300],[570,115],[713,369],[726,227],[925,158],[925,228]]
 let nums=[[0,1,2],[0,2,3],[3,2,4],[3,4,5],[5,4,6],[5,6,7],[7,6,8],[8,6,9],[8,9,10]]
 c.save();c.scale(1.6,1.6);c.drawImage(im.room,0,0,1000,450)
 c.beginPath();poly(c,[[0,0],[1000,0],[1000,450],[0,450]]);poly(c,[[374,0],[413,0],[410,371],[372,371]]);poly(c,[[140,381],[147,257],[184,345],[230,336],[228,319],[246,314],[259,322],[300,312],[353,310],[370,302],[433,298],[460,299],[489,309],[521,310],[540,298],[551,315],[593,318],[617,331],[654,315],[656,347],[734,376],[770,410]]);c.clip('evenodd')
 for(let i of all){let p=nums[i].map(j=>to[j]);let [[x,y],[u,v],[s,h]]=faces[i].map(pt=>pt.map(n=>n*1600/2048));let m=new DOMMatrix([u-x,v-y,s-x,h-y,x,y]).inverse(),[a,b,d]=p;let r=new DOMMatrix([b[0]-a[0],b[1]-a[1],d[0]-a[0],d[1]-a[1],...a]).multiply(m)
 c.save();c.beginPath();poly(c,p);c.clip();c.transform(r.a,r.b,r.c,r.d,r.e,r.f);c.drawImage(img,0,0,1600,500);c.restore()}
 c.restore()
}
