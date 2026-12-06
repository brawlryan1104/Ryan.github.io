import numpy as np, os, json, io
from PIL import Image
from scipy import ndimage as ndi
import cutout
cutout.P='/mnt/user-data/attachments/d496fab2-1a7a-5152-851c-4dffd6ec0f0c/%s-image.png'
os.makedirs('cand',exist_ok=True)
def figs(f,rows,ncol=10,minA=9000):
    im,fg=cutout.load(f);H,W=fg.shape;lab,n=ndi.label(fg);sl=ndi.find_objects(lab);A=ndi.sum(fg,lab,range(1,n+1))
    comps=[(i+1,sl[i],A[i]) for i in range(n) if A[i]>=40]
    out=[]
    for ri,(y0,y1) in enumerate(rows):
        cand=[c for c in comps if y0<=(c[1][0].start+c[1][0].stop)/2<y1 and c[2]>=minA]
        # columns
        cols=[[] for _ in range(ncol)]
        for c in cand:
            cx=(c[1][1].start+c[1][1].stop)/2;cols[min(ncol-1,int(cx/W*ncol))].append(c)
        for ci,cs in enumerate(cols):
            if not cs:out.append(None);continue
            m=max(cs,key=lambda c:c[2]);s=m[1];x0,x1,yy0,yy1=s[1].start,s[1].stop,s[0].start,s[0].stop
            pad=10;keep=[m[0]]
            for c in comps:
                t=c[1];
                if c[0]!=m[0] and t[1].start>=x0-pad and t[1].stop<=x1+pad and t[0].start>=yy0-pad and t[0].stop<=yy1+pad:keep.append(c[0])
            mk=np.isin(lab,keep);ys,xs=np.where(mk[yy0:yy1,x0:x1]);
            a=np.array(im.convert('RGBA'))[yy0:yy1,x0:x1].copy();a[...,3]=(mk[yy0:yy1,x0:x1]*255).astype(np.uint8)
            out.append((Image.fromarray(a),m[2],(len(keep))))
    return out
SPEC={'A':('94011ff6',[(0,255),(255,510),(510,765),(765,1024)]),'B':('b83f0522',[(40,330),(330,590),(590,850),(850,1024)]),
 'C':('8d647730',[(0,275),(275,540)]),'D':('bcf58224',[(0,290),(380,660)]),'E':('cd9dca0e',[(50,290),(280,470)])}
if __name__=='__main__':
    res={}
    for k,(f,rows) in SPEC.items():
        L=figs(f,rows)
        for i,x in enumerate(L):
            if x is None:continue
            im,A,nk=x;fn=f'cand/{k}{i:02d}.png';im.save(fn);res[fn]=[im.size[0],im.size[1],int(A)]
    json.dump(res,open('cand/info.json','w'));print(len(res))
