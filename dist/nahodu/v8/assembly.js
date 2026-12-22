// The same word in the vortex has the same trajectory, target and colour on every seek.
function sheet(w,h){
 const frame=document.createElement('canvas')
 frame.width=w;frame.height=h
 return frame.getContext('2d')
}
function prepareAssembly(){
 const mask=sheet(1240,148),surface=sheet(1240,148)
 txt(mask,'FIGHT THE BALL',620,122,135,white,900,.145,'center',1190)
 const pixels=mask.getImageData(0,0,1240,148).data,points=[]
 for(let x=0;x<1240;x+=3)for(let y=0;y<148;y+=3){
  if(pixels[(y*1240+x)*4+3]>160)points.push([x+380,y+172])
 }
 const labels=sheet(2800,208)
 for(let row=0;row<14;row++){
  let x=-30
  labels.font='700 11px Geo'
  for(let j=0;x<2800;j++){
   let word=sports[(row*7+j)%sports.length]
   labels.fillStyle=(j+row*4)%6===1?lime:white
   labels.fillText(word,x,12+row*14)
   x+=labels.measureText(word).width+11
  }
 }
 const atlas=sheet(512,48*32)
 for(let k=0;k<48;k++){
  atlas.font='600 25px Geo';atlas.textBaseline='middle';atlas.textAlign='center'
  atlas.fillStyle=white;atlas.fillText(sports[k],128,16+k*32,202)
  atlas.fillStyle=lime;atlas.fillText(sports[k],384,16+k*32,202)
 }
 const targets=[]
 for(let m=0;m<2;m++)for(let k=0;k<19;k++)for(let j=0;j<54;j++){
  const i=targets.length,side=m===0?0:.5
  const u=(j+rand(i+11))/54,rank=side+u*.5
  const [x,y]=points[Math.min(points.length-1,Math.floor(rank*points.length))]
  targets.push({m,k,j,x,y,rank,delay:.64*rank+.43*rand(i+7)+k*.011,word:(j*5+k*11+48000)%sports.length})
 }
 return {mask,surface,labels,atlas,targets}
}
function assembly(c,t){
 const data=assembly.data||(assembly.data=prepareAssembly())
 const {mask,surface:b,labels,atlas,targets}=data
 const sin=Math.sin,cos=Math.cos
 c.save()
 if(t<16.75)for(const p of targets){
  const {m,k,j,x,y,delay,word}=p
  const u=ease((t-13.28-delay)/2.13)
  if(u>=1)continue
  const a=tau*j/54+t*.32,phi=2*a+t+k*.072,z=cos(phi)
  const dx=460+820*m+(298+107*sin(phi))*cos(a)-x
  const dy=278+154*sin(a)+91*sin(phi)+k*5-y
  const twist=(m?-1:1)*(.73+.017*k)*u*(2-u)
  const cp=cos(twist),sp=sin(twist)
  const xx=x+(1-u)*(dx*cp-1.42*dy*sp),yy=y+(1-u)*(dy*cp+.46*dx*sp)
  if(xx<-45||xx>2090||yy<-30||yy>670)continue
  const angle=(.53*cos(a)+.22*sin(phi)+twist)*(1-u)
  const size=(9+z*3)*(1-.55*u)
  c.save();c.translate(xx,yy);c.rotate(angle)
  c.globalAlpha=(.53+z*.46+u*.22)*(1-ease((u-.64)/.36))
  c.drawImage(atlas.canvas,z>.61||u>.62?256:0,32*word,256,32,-size*3.33,-size*.64,size*6.66,size*1.28)
  c.restore()
 }
 // Moving rows are clipped twice: by the glyphs and by the travelling reveal.
 if(t>=14.15){
  const solid=ease((t-16.56)/.89)
  b.clearRect(0,0,1240,148)
  b.save()
  block(b,0,0,1240,148,'#e3f0b52c')
  for(let r=0;r<11;r++){
   let offset=395+((r%2?1:-1)*85*(t-16))+r*13
   b.drawImage(labels.canvas,offset,r*14,1240,14,0,r*14,1240,14)
  }
  if(solid){b.globalAlpha=solid;block(b,0,0,1240,148,white);b.globalAlpha=1}
  const head=(t-14.15)*670
  const shine=b.createLinearGradient(head-340,0,head+35,95)
  shine.addColorStop(0,'#c8ff0100');shine.addColorStop(.59,'#c8ff01aa');shine.addColorStop(1,'#c8ff0100')
  block(b,0,0,1240,148,shine)
  b.globalCompositeOperation='destination-in'
  b.drawImage(mask.canvas,0,0)
  const gate=b.createLinearGradient(head-190,0,head+20,62)
  gate.addColorStop(0,'#fff');gate.addColorStop(1,'#fff0')
  block(b,0,0,1240,148,gate)
  b.restore()
  c.drawImage(b.canvas,380,172)
 }
 // Reveal the partner marks in sequence, without changing their proportions.
 for(let i=0;i<3;i++){
  const u=ease((t-17.24-i*.22)/.58)
  if(u<=0)continue
  c.save();c.globalAlpha=u
  const x=1000+(i-1)*131,y=382+11*(1-u)
  c.beginPath();c.rect(x-116,y+60-120*u,232,120*u);c.clip()
  if(i===1)txt(c,'×',x,y+11,32,white,300)
  else logo(c,i?'r':'n',x,y,i?201:194,'white')
  c.restore()
 }
 c.restore()
}
