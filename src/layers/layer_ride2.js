// 騎乘：海陸空各選一隻出戰，切換只在「步行→陸→水→空」之間循環；騎乘時不做走路動作
{
const kindOf=id=>{const m=MT.find(x=>x[0]==id);return m?m[1]:-1};
const pick=k=>{const o=owMo();o.pk=o.pk||{};let id=o.pk[k];if(!(id&&o.mt.includes(id)&&kindOf(id)==k)){const l=MT.find(x=>x[1]==k&&o.mt.includes(x[0]));id=l?l[0]:0;if(id)o.pk[k]=id}return id};
const _mount=owMount;
owMount=function(id){const o=owMo(),k=kindOf(id);if(k>=0&&o.mt.includes(id)){o.pk=o.pk||{};o.pk[k]=id}return _mount(id)};
owRide=function(){const o=owMo();if(!o.mt.length){owMsg("🏇 還沒有坐騎，請到「🏇 騎乘抽獎」抽取！");return}
 const seq=[0,1,2].map(pick).filter(x=>x);const i=o.m?seq.indexOf(o.ma):-1;
 if(i+1>=seq.length)owDismount();else owMount(seq[i+1])};
owPk=function(id){const o=owMo(),k=kindOf(id);if(k<0||!o.mt.includes(id))return;o.pk=o.pk||{};o.pk[k]=id;if(S=="owride")draw()};
const _r2=owRide2;
owRide2=function(){const o=owMo();[0,1,2].forEach(pick);let h=_r2();
 h=h.replace(/(<button[^>]*onclick="owMount\((\d+)\)">[^<]*<\/button>)/g,(m,b,id)=>{const on=o.pk[kindOf(+id)]==+id;return b+` <button style="padding:2px 6px;font-size:12px;${on?"background:#fc3;color:#000":""}" onclick="owPk(${id})">${on?"★出戰":"☆設為出戰"}</button>`});
 return h.replace("<small>在地圖按","<small>海／陸／空各選一隻「★出戰」，地圖按「騎乘切換」只會在 步行→陸→水→空 之間切換（騎乘時角色不會做走路動作）。在地圖按")};
}
