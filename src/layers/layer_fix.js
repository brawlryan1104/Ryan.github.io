// ===== v59 修正層 =====
// 極巨大冒險連線：房主先選角後，「等待」狀態不再同步給好友（否則好友畫面變成等待、選不了角色）
{
const _rv=daRecv;daRecv=function(d){if(d&&d.ph=="wait")return;return _rv(d)};
const _ds=daS;daS=function(){if(DA&&!DA.guest&&DA.ph=="wait")return"<h3>🌋 極巨大冒險</h3><div class=card>"+(DA.vr||"等待好友選擇…")+"</div>"+bt("取消並離開","daLeave()");return _ds()};
const _dm=daMsg;daMsg=function(m){if(m.t=="daquit"&&DA&&DA.guest){DA=null;R=null;M="好友離開了冒險";go("da");return}return _dm(m)};
const _dl=daLeave;daLeave=function(){if(DA&&DA.net&&DA.net.host)send({t:"daquit"});return _dl()};
}
// 極巨大冒險捕捉：個體值基礎為 A（約 75～85%），高星關卡才有機會更高
function daIV(n){const v=[0,0,0,0].map(()=>rnd(22,27)),k=n>=5?2:n>=3?1:0,ix=[0,1,2,3].sort(()=>Math.random()-.5);for(let i=0;i<k;i++)v[ix[i]]=31;return v}
// 地圖商店／道館：離開後角色站在門外，避免返回地圖時又立刻進入
{const _d=owDoor;owDoor=function(t){const o=G.ow;if(o&&window.OW){o.x=OW.px;o.y=OW.py}return _d(t)}}
// 圖鑑：極巨化分頁
function dexX(){const own=Object.values(G.mons).filter(m=>m.da),ids=Object.keys(GMX).map(Number),have=new Set(own.map(m=>m.id));
let h=`<div class=card>🌋 在「極巨大冒險」捕獲的寶可夢，可消耗極巨能量極巨化（最大HP×1.6，持續 1 小時）。<br>目前擁有可極巨化寶可夢 <b>${own.length}</b> 隻；超極巨化型態收集 <b>${ids.filter(i=>have.has(i)).length}/${ids.length}</b>。</div>`;
h+=`<div class=card><b>擁有的可極巨化寶可夢</b></div>`;
h+=own.length?own.map(m=>`<div class=card style="display:flex;align-items:center;gap:8px">${owI(m.id,m.s,56,GMX[m.id]?1:0)}<div style=flex:1><b>${N[m.id-1]}</b>${m.s?"✨":""} Lv${m.L}${GMX[m.id]?" <small style='color:#fc3'>（超極巨型態）</small>":""}<br><small>${ivTx(m)}</small></div></div>`).join(""):`<div class=card><small>還沒有。去「極巨大冒險」挑戰並捕獲吧！</small></div>`;
h+=`<div class=card><b>超極巨化（Gmax）型態一覽</b><br><small>全彩＝已擁有；灰色＝尚未擁有</small></div><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">`+ids.map(i=>`<div class=card style="width:29%;text-align:center;padding:4px;margin:0;${have.has(i)?"":"filter:grayscale(1) brightness(.55)"}">${owI(i,0,64,1)}<br><small>${N[i-1]}</small></div>`).join("")+`</div>`;return h}
{const _oc=owCos;owCos=function(){return bt("🏇 騎乘抽獎（解鎖衝浪／飛行）","go('owride')")+_oc()}}
// 返回地圖時若角色仍站在店門／道館門／中心門上，往下推出門外，避免再次立刻進入
{const _oi=owInit;owInit=function(){_oi();try{const t=owT(Math.floor(OW.px),Math.floor(OW.py));if(t==12||t==14||t==16){for(let k=1;k<6;k++){if(![12,14,16].includes(owT(Math.floor(OW.px),Math.floor(OW.py+k)))&&owFree(OW.px,OW.py+k)){OW.py+=k;break}}G.ow.x=OW.px;G.ow.y=OW.py}}catch(e){}}}
