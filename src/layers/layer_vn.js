// ======== 視覺小說式對話：說話者頭像＋表情（逐句顯示）========
const VNC={你:"#4aa3df",莉亞:"#7bbf6a",凱恩:"#d0453b",瑟琳:"#d03a74",博士:"#e08a2e",朝斗:"#6f8fe0",澪:"#6c7fe0",隼人:"#c07a2c",薇拉:"#b8bcc4",卡洛:"#a8745c",小晴:"#f2a640",小樹:"#8aaa3a",洛克:"#d4a017",洛衡:"#d9c77a",尤里:"#e6d28a"};
const VNA={艾德蒙:"博士"};
const VNN=Object.keys(VNC).filter(x=>x!="你").concat(Object.keys(VNA));
let VN={k:"",n:1,last:""};
const VNX=[["c",/哭|淚|眼眶|哽咽|抽泣|泣/],["a",/怒|吼|生氣|憤|咬牙|瞪著|閉嘴|不准|混帳/],["x",/驚|愣|怔|瞪大|竟然|倒抽|怎麼可能|嚇/],["l",/大笑|笑出|哈哈|開懷|笑得/],["sh",/臉紅|耳朵發紅|害羞|不好意思|別開臉|紅了/],["w",/苦笑|擔心|不安|低聲|輕聲|沉默|嘆|顫|低下頭|垂下|猶豫|愧疚|難過|悲|痛|疲|喃喃/],["s",/笑|開心|高興|謝謝|太好了|眼睛亮|鬆了口氣/],["t",/想|沉思|推眼鏡|皺|疑|為什麼|？|\?/]];
function vnExp(l){for(const[k,r]of VNX)if(r.test(l))return k;return"n"}
function vnLast(l){let b=null,bi=-1;for(const n of VNN){const i=l.lastIndexOf(n);if(i>bi){bi=i;b=VNA[n]||n}}return b}
function vnSp(l,cur){
  const q=l.indexOf("「");if(q<0)return null;
  const pre=l.slice(0,q);
  if(q==0){const e=l.lastIndexOf("」"),af=e>=0?l.slice(e+1):"";let b=null,bi=1e9;for(const n of VNN){const i=af.indexOf(n);if(i>=0&&i<bi){bi=i;b=VNA[n]||n}}return b||cur||null}
  if(pre.length>30)return null;
  let best=null,bi=1e9;
  for(const n of VNN){const i=pre.indexOf(n);if(i>=0&&i<bi){bi=i;best=VNA[n]||n}}
  if(pre.indexOf("你")==0)best="你";
  return best}
let _vnMe=null,_vnMeK="";
function vnMe(){const tmp=!G.ow;if(tmp)G.ow={o:0,cs:[0],os:[]};try{const cs=owCs()[2],k=cs.join("|")+"|"+((G.ow||{}).oe||"")+"|"+((G.ow||{}).oa||"");if(_vnMeK==k&&_vnMe)return _vnMe;const sp=owSpr(cs,0,0),c=document.createElement("canvas");c.width=c.height=56;const x=c.getContext("2d");x.fillStyle="#3a4a6a";x.fillRect(0,0,56,56);x.imageSmoothingEnabled=false;if(sp.width==24)x.drawImage(sp,2,2,20,20,0,0,56,56);else x.drawImage(sp,12,10,48,48,0,0,56,56);_vnMe=c.toDataURL("image/png");_vnMeK=k;return _vnMe}catch(e){return""}finally{if(tmp)delete G.ow}}
function vnPort(n,ex){
  const c=VNC[n]||"#889";
  if(n=="你"){const u=vnMe();return`<div class=vnp style="--c:${c}">${u?`<img src="${u}" style="image-rendering:auto">`:`<b>你</b>`}</div>`}
  const d=typeof PT!="undefined"&&PT[n];
  if(d){const u=d[ex]||d.n;return`<div class=vnp style="--c:${c}"><img src="${u}"></div>`}
  return`<div class=vnp style="--c:${c}"><b style="color:${c}">${n[0]}</b></div>`}
function vnRows(lines,upto){
  let prev=null,h="";
  lines.forEach((l,i)=>{
    if(i>=upto)return;
    const sp=vnSp(l,prev);
    if(!sp){const m=vnLast(l);if(m)prev=m}
    const cur=i==upto-1?" vnnew":"";
    if(!sp){h+=`<div class="vnnar${cur}">${l}</div>`;return}
    prev=sp;
    const ex=vnExp(l),q=l.indexOf("「");let txt=l,act="";
    if(q>0&&q<=30){act=l.slice(0,q).replace(/[：:，,]+$/,"").replace(sp=="你"?/^你/:new RegExp("^"+(Object.keys(VNA).find(k=>VNA[k]==sp)&&l.indexOf(Object.keys(VNA).find(k=>VNA[k]==sp))==0?Object.keys(VNA).find(k=>VNA[k]==sp):sp)),"");if(act=="說")act="";txt=l.slice(q)}
    if(act)txt=`<span class=vnact>（${act}）</span>`+txt;
    const me=sp=="你"?" me":"";
    h+=`<div class="vnr${me}${cur}" style="--c:${VNC[sp]||"#889"}">${vnPort(sp,ex)}<div class=vnb><div class=vnn>${sp}</div>${txt}</div></div>`});
  return h}
function vnScroll(){setTimeout(()=>{const e=document.getElementById("vnend");if(e)e.scrollIntoView({block:"end",behavior:"smooth"})},40)}
function vnNext(){VN.n++;draw();vnScroll()}
function vnAll(){VN.n=999;draw();vnScroll()}
const _story_vn=story;
story=function(){
  const id=G.sc,s=ST[id],t=G.st[id];
  if(!s||t.d)return _story_vn();
  const p=s.S[t.i];
  if(p&&p.k=="ch"){
    const bk2=bt("中斷劇情（進度已保存，回主頁）","go('home')"),hd2=`<div class=card><b>${s.n}</b>　<small>${t.i+1}/${s.S.length}</small></div>`;
    if(t.r!=null){const r=(p.o[t.r][1]||"").split("|").filter(x=>x!=="");VN.k="";return hd2+`<div class=vn>${vnRows(r,r.length)}</div>`+bt("繼續","stAdv()")+bk2}
    let q="";try{q=typeof p.t=="function"?p.t():(p.t||"")}catch(e){return _story_vn()}
    const ql=q.split("|").filter(x=>x!=="");return hd2+`<div class=vn>${vnRows(ql,ql.length)}</div>`+p.o.map((o,j)=>bt(o[0],`stPick(${j})`)).join("")+bk2}
  if(!p||p.k!="say")return _story_vn();
  let tx="";try{tx=typeof p.t=="function"?p.t():(p.t||"")}catch(e){return _story_vn()}
  const lines=tx.split("|").filter(x=>x!==""),key=id+":"+t.i;
  if(VN.k!=key){VN.k=key;VN.n=1}
  const n=Math.min(VN.n,lines.length),done=n>=lines.length;
  const bk=bt("中斷劇情（進度已保存，回主頁）","go('home')");
  return`<div class=card><b>${s.n}</b>　<small>${t.i+1}/${s.S.length}</small></div><div class=vn>${vnRows(lines,n)}</div>`+
    (done?bt("繼續","stAdv()"):bt(`▶ 下一句（${n}/${lines.length}）`,"vnNext()")+bt("⏭ 本段全部顯示","vnAll()"))+bk+`<div id=vnend></div>`};
(function(){const st=document.createElement("style");st.textContent=`
.vn{margin:6px 0}
.vnr{display:flex;gap:8px;margin:9px 0;align-items:flex-start}
.vnr.me{flex-direction:row-reverse}
.vnp{flex:none;width:78px;height:78px;border-radius:12px;overflow:hidden;border:2px solid var(--c,#889);background:#1c2233;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px #0006}
.vnp img{width:100%;height:100%;object-fit:cover;display:block}
.vnp b{font-size:30px}
.vnb{flex:1;min-width:0;background:linear-gradient(#2d3548,#262d3f);border:1px solid #3a4460;border-left:4px solid var(--c,#889);border-radius:4px 12px 12px 12px;padding:6px 11px 8px;line-height:1.65}
.vnr.me .vnb{border-left:1px solid #3a4460;border-right:4px solid var(--c);border-radius:12px 4px 12px 12px;text-align:right}
.vnact{display:block;font-size:12px;color:#98a3c0;margin-bottom:1px}
.vnn{font-size:12px;font-weight:bold;color:var(--c,#aab);margin-bottom:1px}
.vnnar{color:#b9c0d6;margin:10px 4px;line-height:1.75;font-size:14px}
.vnr{opacity:.82}.vnr.vnnew,.vnnar.vnnew{opacity:1;animation:vnin .25s ease-out}
@keyframes vnin{from{opacity:0}to{opacity:1}}
.vnr.vnnew .vnb{border-color:var(--c)}
@media(max-width:380px){.vnp{width:64px;height:64px}}`;document.head.appendChild(st)})();
