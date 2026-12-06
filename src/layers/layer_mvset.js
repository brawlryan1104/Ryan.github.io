// ===== 大地圖對戰：開始前自選 4 個已解鎖招式 =====
function o3Mv(p){const all=mvs(p.m).filter(x=>x[2]>0);let v=[];if(p.m.lo)v=p.m.lo.map(n=>all.find(x=>x[0]==n)).filter(Boolean).slice(0,4);if(!v.length)v=all.slice(0,4);if(!v.length)v=[["撞擊",0,40]];return p.dm>0?v.map(x=>[mxName(p.m,x[1]),x[1],mxPow(x[2],p.m,x[1])]):v}
{
O3BT.push({k:"mvset",x:312,y:166,r:15,l:"📋",f:()=>o3MvOpen()});
let box=null,cur=0,lk=0;
function esc(s){return String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}
function render(){
  const us=G.team.filter(u=>G.mons[u]);if(cur>=us.length)cur=0;const m=G.mons[us[cur]],all=mvs(m).filter(x=>x[2]>0);
  if(!m.lo)m.lo=all.slice(0,4).map(x=>x[0]);m.lo=m.lo.filter(n=>all.some(x=>x[0]==n));
  const chips=us.map((u,i)=>`<button data-t="${i}" style="margin:2px;padding:4px 8px;border-radius:8px;border:2px solid ${i==cur?"#ffd34a":"#556"};background:${i==cur?"#3a3320":"#1b2236"};color:#fff;font-size:12px">${esc(nm(G.mons[u]))}</button>`).join("");
  const rows=all.map(x=>{const on=m.lo.indexOf(x[0]),l=mlv(m,x[0]);return `<button data-m="${esc(x[0])}" style="display:flex;justify-content:space-between;width:100%;margin:3px 0;padding:8px 10px;border-radius:9px;border:2px solid ${on>=0?"#ffd34a":"#445"};background:${on>=0?"#3a3320":"#1b2236"};color:#fff;font-size:14px"><span>${on>=0?"①②③④"[on]+" ":""}${esc(x[0])}</span><span style="opacity:.75;font-size:12px">威力 ${x[2]}　Lv${l}</span></button>`}).join("");
  box.innerHTML=`<div style="font-weight:bold;font-size:15px;margin-bottom:4px">📋 對戰招式（選 4 個）</div><div>${chips}</div><div style="font-size:12px;opacity:.8;margin:4px 0">${esc(nm(m))}　已選 ${m.lo.length}/4　（點招式切換，順序＝按鈕順序）</div><div style="max-height:46vh;overflow:auto">${rows||"<small>沒有可用的攻擊招式</small>"}</div><button data-x="1" style="margin-top:8px;width:100%;padding:10px;border-radius:10px;border:0;background:#ffd34a;color:#222;font-weight:bold;font-size:15px">完成</button>`;
  box.onclick=e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();
    if(b.dataset.x){close();return}
    if(b.dataset.t!=null){cur=+b.dataset.t;render();return}
    if(b.dataset.m){const n=b.dataset.m,i=m.lo.indexOf(n);if(i>=0){if(m.lo.length<=1)return;m.lo.splice(i,1)}else{if(m.lo.length>=4)m.lo.shift();m.lo.push(n)}render()}};
}
function close(){if(box){box.remove();box=null}OW.lock=lk}
window.o3MvOpen=function(){if(O3.fb){o3Toast("對戰中無法更換招式");return}if(box)return;
  const cu=O3.cu;const us=G.team.filter(u=>G.mons[u]);const i=us.indexOf(cu);cur=i>=0?i:0;
  lk=OW.lock||0;OW.lock=1;box=document.createElement("div");
  box.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,380px);max-height:88vh;overflow:auto;background:rgba(12,16,30,.97);color:#fff;border:2px solid #ffd34a;border-radius:14px;padding:12px;z-index:9999;font-family:sans-serif;box-shadow:0 8px 30px #000a";
  document.body.appendChild(box);render()};
}
