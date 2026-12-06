// ===== 3D競技場：開局難度略微下調（僅第一區前約 3 分鐘，逐漸回到原本強度）=====
{
const early=r=>r&&r.zi==0&&r.loop==0?Math.max(0,1-r.t/180):0;
const _mk=a3Mk;a3Mk=function(r,id,role,x,z,o){const e=_mk(r,id,role,x,z,o),k=early(r);let f=.9;if(k>0&&role!="B")f*=1-.25*k;e.hp*=f;e.mx*=f;return e};
const _hu=a3Hurt;a3Hurt=function(d,t,from){const r=A3&&A3.run,k=early(r);return _hu(d*.9*(k>0?1-.2*k:1),t,from)};
const _sp=a3SpawnOne;a3SpawnOne=function(r,role,x,z,o){if(!role&&x==null&&Math.random()<.18*early(r))return null;return _sp(r,role,x,z,o)};
}
// ===== 大地圖：PP 會緩慢自然恢復（約每 25 秒、每個招式回 1 點，隊伍全員適用）=====
setInterval(()=>{try{if(S!="world"||!G.team)return;for(const u of G.team){const m=G.mons[u];if(!m||!m.pp)continue;for(const k in m.pp)if(m.pp[k]>0)m.pp[k]--}}catch(e){}},25000);
// ===== 極巨大冒險：對手微調 + 隊友更聰明 =====
{
const _d=owDmg;owDmg=function(a,d,mv,k){const x=_d(a,d,mv,k);return R&&R.da&&R.b===a?Math.max(1,Math.floor(x*.88)):x};
const _b=daBattle;daBattle=function(){_b.apply(this,arguments);try{if(R&&R.da&&R.b){R.b.hp=R.b.mx=Math.round(R.b.mx*.92)}}catch(e){}};
}
function owSmart(a,v){const t=ty(R.b.m.id),st=ty(a.m.id);
  const sc=x=>x[2]>0?x[2]*eff(x[1],t)*(st.includes(x[1])?1.5:1):-1;
  const L=v.filter(x=>!x[3]&&x[2]>0).sort((p,q)=>sc(q)-sc(p));
  if(!L.length)return v[0];
  // 避開無效招式；多數時候選最強，偶爾選第二強增加變化
  const ok=L.filter(x=>eff(x[1],t)>0);const P=ok.length?ok:L;
  return P.length>1&&Math.random()<.12?P[1]:P[0]}
function owAl(){const r=R;r.p.forEach((a,j)=>{if(j>=r.mine&&!a.dead)r.q.push(()=>{
  // 極巨化：有剋制招式時積極使用；回合還很多時也會在中盤使用
  if(!r.dmU&&!a.dm&&!a.remote&&!a.dead&&(owSE(a)?Math.random()<.9:r.turns<=9&&Math.random()<.4)){r.dmU=1;a.dm=3;a.hp*=2;a.mx*=2;r.log.push(`🔥 ${a.n}使用了共用的極巨能量，極巨化了！`);r.fx.adx=j}
  const v=owMv(a);
  if(a.remote&&DA&&DA.net&&DA.net.fc){const c=DA.net.fc;DA.net.fc=null;if(c.dx&&!a.dm){a.dm=3;a.hp*=2;a.mx*=2;r.log.push(a.n+"極巨化了！")}const w=owMv(a)[c.i]||v[0];if(w[3]=="g"){r.guard=2;r.log.push(a.n+"使用了極巨防壁！")}else owHitB(a,w,1)}
  else{
    // 隊友血量低且極巨化中、本隊領頭血量也低時：偶爾用極巨防壁保護
    const g=v.find(x=>x[3]=="g"),lead=r.p[r.act];
    if(g&&lead&&!lead.dead&&lead.hp<lead.mx*.35&&Math.random()<.5){r.guard=2;r.log.push(a.n+"使用了極巨防壁！")}
    else owHitB(a,owSmart(a,v),1)}
})});r.q.push(owBoss,owTurn)}
// ===== 魄力之盾出現頻率 -20%（每次門檻觸發有 20% 機率不展開盾）=====
{const _h=owHitB;owHitB=function(a,mv,k){const r=R,b=r&&r.b;if(!b)return _h(a,mv,k);const s1=b.s1,s2=b.s2,L=r.log.length;_h(a,mv,k);
  if((!s1&&b.s1||!s2&&b.s2)&&Math.random()<.2){b.sh=0;b.sm=0;for(let i=L;i<r.log.length;i++)if(/魄力之盾展開了/.test(r.log[i]))r.log[i]="💢 極巨寶可夢氣勢高漲！（這次沒有展開盾）"}}}
