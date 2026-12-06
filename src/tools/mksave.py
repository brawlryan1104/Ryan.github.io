from playwright.sync_api import sync_playwright
import json,re,base64
raw=open('/mnt/user-data/attachments/d496fab2-1a7a-5152-851c-4dffd6ec0f0c/ce63aa1f-attachment.txt').read()
raw=re.sub(r'^\s*\d+\t','',raw,flags=re.M) if raw[:3].strip().isdigit() else raw
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.route('**/*.png',lambda r:r.fulfill(path='ph.png'))
    pg.goto('file:///home/claude/w2/v59.html');pg.wait_for_timeout(1500)
    r=pg.evaluate("""(raw)=>{G=JSON.parse(raw);const av=Math.floor(G.team.reduce((a,u)=>a+G.mons[u].L,0)/G.team.length);
    const add=(id,sh,da)=>{const m=newMon(id,Math.max(1,Math.min(LM,av+rnd(-10,10))),sh);if(da){m.da=1;m.iv=[31,31,31,31];m.hp=mh(m)}G.dex[id]=2;if(sh){G.dsx=G.dsx||{};G.dsx[id]=1}return m};
    const out=[];
    [[721,0,1],[644,0,0],[646,0,0],[494,1,0],[890,1,0],[150,1,0]].forEach(a=>{const m=add(...a);out.push([a[0],m.L,m.s,m.da||0])});
    G.money=Math.max(G.money,500000);
    const o=G.ow=G.ow||{};o.cs=o.cs||[];o.os=o.os||[];o.xs=o.xs||[];o.starter=1;
    const ci=OWCS.findIndex(c=>c.k0=='f5'),m1=OWCS.findIndex(c=>c.k0=='m1');
    [m1,ci].forEach(i=>{if(!o.cs.includes(i))o.cs.push(i)});o.o=ci;
    ['f11','f12','f16','m35','m36','m48','f57'].forEach(k=>{if(!o.os.includes(k))o.os.push(k)});
    if(!o.xs.includes('ex_f5'))o.xs.push('ex_f5');
    return [av,out,ci,m1,G.nu,G.money,OWOBY.f11.n,OWOBY.f12.n,OWOBY.f16.n,OWOBY.m48.n,OWOBY.f57.n,JSON.stringify(G)]}""",raw)
    print(r[:11]);open('/home/claude/w2/save_new.json','w').write(r[11])
    open('/tmp/f3.png','wb').write(base64.b64decode(pg.evaluate("()=>OWIMG['bf_f3']").split(',')[1]))
