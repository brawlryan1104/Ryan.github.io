import numpy as np, json
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
P='/mnt/user-data/attachments/d496fab2-1a7a-5152-851c-4dffd6ec0f0c/%s-image.png'
def load(f):
    im=Image.open(P%f).convert('RGB');a=np.array(im).astype(int)
    bg=(a.min(2)>=238);lab,n=ndi.label(bg);b=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);b.discard(0)
    bgm=np.isin(lab,list(b));fg=~bgm;fg=ndi.binary_opening(fg,iterations=1);fg=ndi.binary_fill_holes(fg)
    return im,fg
def comps(fg,y0,y1,dil=5,minA=300):
    sub=fg[y0:y1];g=ndi.binary_dilation(sub,iterations=dil);lab,n=ndi.label(g);out=[]
    for i,sl in enumerate(ndi.find_objects(lab)):
        m=(lab[sl]==i+1)&sub[sl];A=m.sum()
        if A<minA:continue
        out.append((sl[1].start,sl[0].start+y0,sl[1].stop,sl[0].stop+y0,A))
    return sorted(out)
if __name__=='__main__':
    res={}
    for nm,f,bands in [('A','a76e1bb0',[(17,232),(240,377),(389,517),(525,629),(640,765),(769,994)]),('B','4b24bd83',[(19,329),(358,604),(619,888),(902,1010)])]:
        im,fg=load(f)
        for bi,(y0,y1) in enumerate(bands):
            cs=comps(fg,y0,y1);res[f'{nm}{bi}']=cs;print(nm,bi,len(cs),[(c[0],c[2]-c[0],c[3]-c[1]) for c in cs][:30])
    json.dump(res,open('comps.json','w'))
