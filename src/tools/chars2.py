import numpy as np, base64, io, json
from PIL import Image
from scipy import ndimage as ndi
import cutout
cutout.P='/mnt/user-data/attachments/d496fab2-1a7a-5152-851c-4dffd6ec0f0c/%s-image.png'
def rgba(im,fg,box):
    a=np.array(im.convert('RGBA'));a[...,3]=(fg*255).astype(np.uint8)
    x0,y0,x1,y1=box;return Image.fromarray(a[y0:y1,x0:x1])
def strips(f,n,rows=None,minA=400,cut=False):
    im,fg=cutout.load(f);H,W=fg.shape
    if cut:
        cs=fg.sum(0);bd=[0]
        for i in range(1,n):
            c=int(i*W/n);w=cs[c-80:c+80];bd.append(c-80+int(np.argmin(w)))
        bd.append(W)
        for i in range(n):
            if i:fg[:,bd[i]-1:bd[i]+1]=False
    bands=rows or [(0,H)];out=[]
    for y0,y1 in bands:
        sub=fg[y0:y1];lab,k=ndi.label(sub);sl=ndi.find_objects(lab);groups=[[] for _ in range(n)]
        for i,s in enumerate(sl):
            m=lab[s]==i+1;A=m.sum()
            if A<minA:continue
            cx=(s[1].start+s[1].stop)/2;g=min(n-1,int(cx/W*n));groups[g].append(i+1)
        for g in groups:
            m=np.isin(lab,g);ys,xs=np.where(m)
            full=np.zeros_like(fg);full[y0:y1]=m
            out.append(rgba(im,full,(xs.min(),ys.min()+y0,xs.max()+1,ys.max()+y0+1)))
    return out
def enc(im,H,q=84):
    s=H/im.height;r=im.resize((max(1,round(im.width*s)),H),Image.LANCZOS);b=io.BytesIO();r.save(b,'WEBP',quality=q,method=6);return r,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def step(im):
    a=np.array(im);H,W=a.shape[:2];o=np.zeros((H,W+int(.07*W)+14,4),np.uint8);y0=int(H*.6);k=.07*W
    for y in range(H):
        sh=0 if y<y0 else int(k*(y-y0)/(H-y0));o[y,6+sh:6+sh+W]=a[y]
    r=Image.fromarray(o);return r
K={'f':['f1','f2','f3','f4','f5'],'m':['m1','m2','m3','m4','m5']}
res={};prev=[]
for f,key,H in [('590f787c','m',None),('54a34aa8','f',None),('924478e8','m','b'),('bddc633e','f','b')]:
    ims=strips(f,5,cut=(f=='924478e8'));assert len(ims)==5
    for k,im in zip(K[key],ims):
        _,d=enc(im,560);res[('bf_' if H else '')+k+'_F']=d;prev.append(im)
q=strips('4c3b569f',10,[(100,500),(500,960)])
assert len(q)==20
cutout.P='/mnt/user-data/attachments/d496fab2-1a7a-5152-851c-4dffd6ec0f0c/47673885-image.jpg%s'
wk=strips('',10,[(60,410),(410,780)]);assert len(wk)==20
for gi,key in enumerate(['f','m']):
    for j in range(10):
        im=q[gi*10+j];k=K[key][j%5];dressed=j<5
        r,d=enc(im,300);W_=wk[gi*10+j];_,dw=enc(W_,round(300*(W_.height/.8125)/im.height))
        res[('dq_' if dressed else 'bq_')+k]=d;res[('dw_' if dressed else 'bw_')+k]=dw
js='(function(){const D='+json.dumps(res)+';for(const k in D){const m=k.match(/^(bf_)?([mf]\\d)_F$/);if(m){OWIMG[m[1]?"bf_"+m[2]:m[2]]=D[k]}}\n'
js+='["m1","m2","m3","m4","m5","f1","f2","f3","f4","f5"].forEach(k=>{OWQ["bq_"+k]=D["bq_"+k];OWQ["bw_"+k]=D["bw_"+k];OWQ[k]=D["dq_"+k];OWQ["dw_"+k]=D["dw_"+k];OWIMG[k]=OWIMG[k];});})();\n'
open('layer_chars2.js','w').write(js);print(len(js)//1024,'KB',len(res))
# contact sheets
S=Image.new('RGB',(1500,420),(150,170,150));x=0
for im in prev:
    r=im.resize((int(im.width*400/im.height),400));S.paste(r,(x,0),r);x+=r.width+4
S.save('/tmp/cc.png')
