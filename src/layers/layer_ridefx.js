{
// 騎乘特效：衝浪板＋水花、飛行翅膀＋雲
owRideFx=function(c,rd,tm){
  if(rd==1){const q=(tm/500)%1;c.strokeStyle="rgba(255,255,255,"+(.7-q*.5)+")";c.lineWidth=1.5;c.beginPath();c.ellipse(176,185,16+q*14,5+q*4,0,0,6.3);c.stroke();
    const g=c.createLinearGradient(158,0,194,0);g.addColorStop(0,"#1d6fd0");g.addColorStop(.5,"#59c4ff");g.addColorStop(1,"#1d6fd0");c.fillStyle=g;c.beginPath();c.ellipse(176,184,17,6,0,0,6.3);c.fill();c.strokeStyle="#0a3a78";c.lineWidth=1;c.stroke();
    c.fillStyle="#fff";for(let i=0;i<5;i++){const a=tm/300+i*1.3;c.fillRect(160+((i*9+tm*.02)%32),180+Math.sin(a)*2,2,2)}}
  if(rd==2){const fl=Math.sin(tm/130)*7;
    c.fillStyle="rgba(0,0,0,.18)";c.beginPath();c.ellipse(176,196,12,4,0,0,6.3);c.fill();
    const wing=m=>{c.save();c.translate(176,160);if(m)c.scale(-1,1);[[-34,-18+fl,"#9fc4ff"],[-38,-4+fl*.8,"#d6e6ff"],[-30,10+fl*.5,"#f4f8ff"]].forEach(t=>{c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(t[0]*.6,t[1]-10,t[0],t[1]);c.quadraticCurveTo(t[0]*.5,t[1]+12,-6,12);c.closePath();c.fillStyle=t[2];c.fill();c.strokeStyle="#5470a8";c.lineWidth=1;c.stroke()});c.restore()};
    wing(0);wing(1);
    c.fillStyle="rgba(255,255,255,.8)";for(let i=0;i<3;i++){const x=150+i*26+Math.sin(tm/400+i)*3;c.beginPath();c.arc(x,199,5,0,6.3);c.arc(x+6,200,4,0,6.3);c.fill()}}
};
OW.sc={};
}
