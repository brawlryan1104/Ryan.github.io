from playwright.sync_api import sync_playwright
import sys,json
page=sys.argv[1] if len(sys.argv)>1 else 'v59.html'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1500,'height':920});pg.route('**/*.png',lambda r:r.fulfill(path='ph.png'))
    pg.goto('file:///home/claude/w2/'+page);pg.wait_for_timeout(1500)
    info=pg.evaluate("""()=>{const out=[];['f','m'].forEach(g=>{const ci=OWCS.findIndex(c=>c.k0==(g=='f'?'f1':'m1')||c[4]==(g=='f'?'bf_f1':'bf_m1'));const L=OWOR.filter(x=>x.g==g&&!x.acc);out.push([g,ci,L.map(x=>[x.k,x.n,x.r,x.i])])});window.__I=out;return out.map(o=>[o[0],o[1],o[2].length])}""")
    print(info)
    for g,n in (('f',0),('m',1)):
        tot=info[n][2]
        for pgi in range(0,tot,28):
            pg.evaluate("""([n,s])=>{const [g,ci,L]=window.__I[n];let h='';L.slice(s,s+28).forEach((o,j)=>{h+=`<div style="width:210px;font:11px sans-serif;height:230px;overflow:hidden">${o[0]} ${o[1]} ${o[2]}<br>${owDoll(ci,o[0],null,190)}</div>`});let d=document.getElementById('__d');if(!d){d=document.createElement('div');d.id='__d';d.style.cssText='position:absolute;left:0;top:0;width:1500px;background:#cdd;display:flex;flex-wrap:wrap;z-index:99999';document.body.appendChild(d)}d.innerHTML=h}""",[n,pgi])
            pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/d_{g}_{pgi}.png',clip={'x':0,'y':0,'width':1500,'height':920})
    b.close()
