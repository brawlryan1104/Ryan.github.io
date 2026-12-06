// ===== 多樣化騎乘：24 種坐騎（陸行／水上／空中），地圖上顯示所騎的寶可夢 =====
const MT=[[77,0,"R"],[128,0,"R"],[59,0,"SR"],[135,0,"SR"],[196,0,"SR"],[700,0,"SR"],[243,0,"SSR"],[248,0,"SSR"],
 [130,1,"R"],[226,1,"R"],[131,1,"SR"],[134,1,"SR"],[350,1,"SR"],[321,1,"SSR"],[382,1,"SSR"],
 [142,2,"R"],[330,2,"R"],[334,2,"R"],[6,2,"SR"],[149,2,"SR"],[373,2,"SR"],[384,2,"SSR"],[249,2,"SSR"],[250,2,"SSR"]];
const MKN=["🐎 陸行（移動加快）","🌊 水上（可渡水）","☁️ 空中（可越過水、山、樹）"],MKC=[3,1,2],MRC={R:"#6cf",SR:"#c8f",SSR:"#fc3"};
function owMo(){const o=G.ow=G.ow||{};o.mt=o.mt||[];if(!o.mg){o.mg=1;if(o.rs&&!o.mt.includes(131))o.mt.push(131);if(o.rf&&!o.mt.includes(142))o.mt.push(142)}return o}
function owRz(rd){return rd==3?12:rd==1?9:rd==2?16:0}
function owReloc(){if(!owFree(OW.px,OW.py))for(let r=1;r<15;r++){let f=0;for(let a=0;a<16;a++){const x=OW.px+Math.cos(a*.39)*r,y=OW.py+Math.sin(a*.39)*r;if(owFree(x,y)){OW.px=x;OW.py=y;f=1;break}}if(f)break}}
function owMount(id){const o=owMo(),mt=MT.find(x=>x[0]==id);if(!mt||!o.mt.includes(id))return;o.ma=id;o.m=MKC[mt[1]];owReloc();owMsg(`🏇 騎乘中：<b style="color:${MRC[mt[2]]}">${N[id-1]}</b>　${MKN[mt[1]]}`);if(S=="owride")draw()}
function owDismount(){const o=owMo();o.m=0;owReloc();owMsg("🚶 改為步行");if(S=="owride")draw()}
owRide=function(){const o=owMo(),L=o.mt;if(!L.length){owMsg("🏇 還沒有坐騎，請到「🏇 騎乘抽獎」抽取！");return}const i=o.m?L.indexOf(o.ma):-1;if(i+1>=L.length)owDismount();else owMount(L[i+1])};
function owMImg(id){OW.mi=OW.mi||{};if(!OW.mi[id]){const im=new Image();im.src=AU+id+".png";im.onerror=()=>{if(!im.dataset.f){im.dataset.f=1;im.src=JSD+id+".png"}};OW.mi[id]=im}return OW.mi[id]}
{const _old=owRideFx;owRideFx=function(c,rd,tm){const o=G.ow,mt=MT.find(x=>x[0]==o.ma);if(!rd||!mt)return rd?_old(c,rd,tm):0;
  const im=owMImg(mt[0]),w=rd==2?60:rd==1?56:52,bob=rd==2?Math.sin(tm/260)*3:rd==1?Math.sin(tm/320)*1.6:(OW.moving?Math.abs(Math.sin(OW.an/140))*2:0);
  if(rd==2){c.fillStyle="rgba(0,0,0,.2)";c.beginPath();c.ellipse(176,200,13,4,0,0,6.3);c.fill()}
  if(rd==1){const q=(tm/600)%1;c.strokeStyle="rgba(255,255,255,"+(.65-q*.5)+")";c.lineWidth=1.5;c.beginPath();c.ellipse(176,190,18+q*14,5+q*4,0,0,6.3);c.stroke();c.fillStyle="rgba(60,150,230,.55)";c.beginPath();c.ellipse(176,190,19,6,0,0,6.3);c.fill()}
  if(im.complete&&im.naturalWidth){const h=w*im.naturalHeight/im.naturalWidth,yb=(rd==2?184:190)-bob;c.save();c.imageSmoothingEnabled=true;if(OW.dir==2){c.translate(352,0);c.scale(-1,1);c.drawImage(im,176-w/2,yb-h,w,h)}else c.drawImage(im,176-w/2,yb-h,w,h);c.restore()}
  else{c.fillStyle=MRC[mt[2]];c.beginPath();c.ellipse(176,180,16,10,0,0,6.3);c.fill()}}}
function owRide2(){const o=owMo(),c=OWGP2*2,cnt=k=>MT.filter(x=>x[1]==k).length;
let h=`<h3>🏇 騎乘</h3><div class=card>目前：${o.m&&o.ma?`<b>${N[o.ma-1]}</b>`:"步行"}　已收集 ${o.mt.length}/${MT.length}<br><small>在地圖按「騎乘切換」會依序換乘已擁有的坐騎；也可以在這裡直接選擇。地圖上會顯示你騎的寶可夢。</small></div>`+(o.m?bt("🚶 下馬（步行）","owDismount()"):"");
[0,1,2].forEach(k=>{const L=MT.filter(x=>x[1]==k);h+=`<div class=card style="background:#1c2540"><b>${MKN[k]}</b>　<small>${L.filter(x=>o.mt.includes(x[0])).length}/${L.length}</small></div><div style="display:flex;flex-wrap:wrap;gap:6px">`+L.map(x=>{const own=o.mt.includes(x[0]),on=o.m&&o.ma==x[0];return`<div class=card style="width:30%;margin:0;padding:4px;text-align:center;${own?"":"filter:grayscale(1) brightness(.5)"};${on?"outline:2px solid #fc3":""}">${owI(x[0],0,56)}<br><small style="color:${MRC[x[2]]}">${x[2]}</small> <small>${N[x[0]-1]}</small>${own?`<br><button style="padding:2px 6px;font-size:12px" onclick="owMount(${x[0]})">${on?"騎乘中":"騎乘"}</button>`:""}</div>`}).join("")+`</div>`});
return h+`<div class=card>💰 $${G.money}　每抽 $${c}<br><small>機率：R 60%／SR 32%／SSR 8%，每種坐騎隨機（陸行 ${cnt(0)}、水上 ${cnt(1)}、空中 ${cnt(2)} 種）。10 連抽至少 1 隻 SR 以上。重複抽到退還 30% 金額。</small></div>`+bt("抽 1 次　$"+c,"owRideRoll(1)",G.money<c)+bt("抽 10 次　$"+c*10,"owRideRoll(10)",G.money<c*10)+bt("🗺️ 回到地圖","go('world')")+bt("主畫面","go('home')")}
function owRideRoll(n){const o=owMo(),c=OWGP2*2;if(G.money<c*n){M="金錢不足";return draw()}G.money-=c*n;let t="",im="",hi=0;
for(let i=0;i<n;i++){const r=Math.random()*100;let q=r<8?"SSR":r<40?"SR":"R";if(n>=10&&i==n-1&&!hi&&q=="R")q="SR";if(q!="R")hi=1;const pl=MT.filter(x=>x[2]==q),it=pl[rnd(0,pl.length-1)],nw=!o.mt.includes(it[0]);if(nw)o.mt.push(it[0]);else{const b=Math.floor(c*.3);G.money+=b}
im+=`<span style="display:inline-block;text-align:center;margin:2px">${owI(it[0],0,n>1?54:110)}<br><small style="color:${MRC[q]}">${q}</small></span>`;t+=`<br><b style="color:${MRC[q]}">${q}</b> ${N[it[0]-1]}（${["陸行","水上","空中"][it[1]]}）${nw?"　✨新！":`　重複，退還 $${Math.floor(c*.3)}`}`}
M="🏇 抽獎結果：<br><div style=\"background:linear-gradient(#ece8f8,#c9c1e6);border-radius:10px;padding:6px;color:#222\">"+im+"</div>"+t;draw()}
