import base64,io,json,colorsys,numpy as np
from PIL import Image
def b64(im,q=82):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def pal(im):
    a=np.array(im.convert('RGBA'));m=a[...,3]>200;p=a[...,:3][m].astype(float)
    l=p.mean(1);sat=np.array([colorsys.rgb_to_hsv(*(x/255))[1] for x in p[::7]])
    ps=p[::7]
    mid=ps[sat>np.percentile(sat,50)].mean(0) if len(ps) else p.mean(0)
    dk=p[l<np.percentile(l,25)].mean(0);lt=p[l>np.percentile(l,80)].mean(0)
    h=lambda c:'#%02x%02x%02x'%tuple(int(x) for x in c);return [h(mid),h(dk),h(lt)],mid
def cname(mid):
    h,s,v=colorsys.rgb_to_hsv(*(mid/255))
    if s<.18:return '銀白' if v>.6 else '墨黑'
    d=h*360
    return '緋紅' if d<15 or d>345 else '琥珀' if d<70 else '翠綠' if d<170 else '蒼藍' if d<250 else '紫晶' if d<310 else '櫻粉'
