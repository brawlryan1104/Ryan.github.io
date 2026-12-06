# 冒煙測試：python3 tests/smoke.py   （需要 playwright + chromium）
import sys,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ok=True
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root)
H.log_message=lambda *a,**k:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':900});err=[]
    pg.on('pageerror',lambda e:err.append(str(e)))
    pg.route('**/*.png',lambda r:r.fulfill(status=204,body='') if r.request.url.find('/assets/')<0 else r.continue_())
    pg.goto('http://127.0.0.1:%d/index.html'%srv.server_port);pg.wait_for_timeout(1500)
    r=pg.evaluate("""()=>{const out={};
      try{go('world');const o=owMo();o.mt=[77,130,142];o.pk={};const s=[];for(let i=0;i<4;i++){owRide();s.push(o.m)}out.ride=s.join()}catch(e){out.ride='ERR '+e}
      try{owCos();owRoll(10);out.cos=[OWOR.filter(x=>!x.acc).length,OWOR.filter(x=>x.acc).length]}catch(e){out.cos='ERR '+e}
      try{out.save=JSON.stringify(G).length>100}catch(e){out.save='ERR '+e}
      return out}""")
    print(r,err)
    ok=not err and 'ERR' not in str(r) and r['ride']=='3,1,2,0'
    b.close()
print('PASS' if ok else 'FAIL');sys.exit(0 if ok else 1)
