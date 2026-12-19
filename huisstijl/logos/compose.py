import sys,cairosvg
from glyphs import Font,text_paths
def build(t1,t2,color,fname,descent_row1=True,mark=False):
    F1=Font(H=100,w=21,asc=50,desc=40);F2=Font(H=54,w=12,asc=30,desc=22)
    gap=12
    top2=-(F1.desc if descent_row1 else 0)-gap
    base2=top2-(F2.H+F2.asc)
    Wb,bp=F1.beta(base2 if not mark else 0)
    items1=[(0,0,bp)]
    x=Wb+F1.H*0.22
    if t1:
        it,xe=text_paths(F1,t1,x,0,F1.H*0.3);items1+=it
    else: xe=Wb
    groups=[(F1,items1)]
    right=xe;bottom=0 if mark else base2-(F2.desc if any(ch in t2 for ch in 'gyjp') else 0)
    if t2 and not mark:
        it2,xe2=text_paths(F2,t2,F1.w+F1.H*0.14,base2,F2.H*0.28);groups.append((F2,it2));right=max(right,xe2)
    topY=max(F1.H+F1.asc,F1.yT+1.7*F1.R+F1.c);pad=8
    vb=f"{-pad} {-topY-pad} {right+2*pad} {topY-bottom+2*pad}"
    body=[]
    for f,items in groups:
        for (x,y,ps) in items:
            for p in ps: body.append(f'<path transform="translate({x:.2f} {-y:.2f})" d="{p}" stroke-width="{f.w:.2f}"/>')
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><g fill="none" stroke="{color}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="8">'+''.join(body)+'</g></svg>'
    open(fname+'.svg','w').write(s);cairosvg.svg2png(bytestring=s.encode(),write_to=fname+'.png',output_height=600 if not mark else 500)
    return s
if __name__=='__main__' and len(sys.argv)>1:
    for nm,col in [('blauw','#1e32be'),('wit','#ffffff'),('zwart','#040707')]:
        build('a vastgoed landmeten','Jordy Vandenbussche',col,f'/home/claude/wm/out/woordmerk-{nm}')
        build('a','',col,f'/home/claude/wm/out/beeldmerk-{nm}',mark=True)
elif __name__=='__main__':
    build('aak','landmeten','#1e32be','/tmp/test_baak',descent_row1=False)
    build('a vastgoed landmeten','Jordy Vandenbussche','#1e32be','/tmp/test_new')
