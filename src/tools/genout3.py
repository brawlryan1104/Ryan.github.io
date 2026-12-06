from genout_lib import *
F=[('A00','星夜公主'),('A01','冰晶女王'),('A02','緋月魔女'),('A03','蒼海歌姬'),('A04','櫻語公主'),('E01','白羽聖女'),('E04','糖霜舞姬'),('E12','赤薔薇伯爵夫人')]
M=[('A20','星夜貴族'),('A22','緋影獵手'),('A23','蒼穹法師'),('D15','紫夜領主'),('D11','雪羽紳士'),('D12','赤焰君主')]
items=[]
for lst,g in ((F,'f'),(M,'m')):
    for c,n in lst:
        im=Image.open('cand/%s.png'%c);items.append(dict(g=g,n=n,r='SSR',img=b64(im,85)))
AC=[(5,'星環皇冠'),(7,'暗夜皇冠'),(15,'銀鏈皇冠'),(1,'藍薔薇髮飾'),(2,'櫻粉髮飾'),(3,'緋紅髮飾'),(4,'冰晶髮飾'),(8,'粉紅蝴蝶結'),(16,'藍寶蝴蝶結'),(21,'藍晶蝶翼翅膀'),(23,'星紋蝶翅膀'),(12,'十字項鍊'),(17,'星鍊項鍊'),(26,'暗夜頸飾')]
for c,n in AC:
    items.append(dict(g='f',n=n,r='SR',acc=1,img=b64(Image.open('cand/X%02d.png'%c),88)))
DEL=[k for k in "f2 f3 f4 f5 f6 f15 f38 f39 f40 m40 m37 f18 f21 f23 f9 f27 f30 f37 m32 m24 m2 m39 m38 m23 m25 m26 m14 m34 m19 m33".split()]
js='(function(){const DEL=new Set('+json.dumps(DEL)+');for(let i=OWOR.length-1;i>=0;i--){const o=OWOR[i];if(o.i>=900||DEL.has(o.k)){OWOR.splice(i,1);delete OWOBY[o.k]}}\nconst N='+json.dumps(items,ensure_ascii=False)+';N.forEach((x,i)=>{const k=x.g+"9"+String(100+i);OWIMG["o_"+k]=x.img;const o={k,g:x.g,i:900+i,n:x.n,r:x.r,acc:!!x.acc,img:"o_"+k};OWOR.push(o);OWOBY[k]=o});\nfor(let i=0;i<OWMS.length;i++)if(!OWRW[i]||!OWOBY[OWRW[i]])OWRW[i]="m1";})();\n'
open('layer_outfit2.js','w').write(js);print(len(js)//1024,'KB')
