import re,sys
def svgs(path):
    s=open(path).read();d={}
    for m in re.finditer(r'<section class="cover[^"]*" id="([^"]+)"[^>]*>\s*<div class="wrap">\s*(<svg class="art".*?</svg>)',s,re.S): d[m.group(1)]=m.group(2)
    return d
o1=svgs('m1_body.orig.html'); o2=svgs('m2_body.orig.html')
def fill(tpl,out,extra):
    t=open(tpl).read()
    def r(m):
        k=m.group(1)
        if k in extra: src,key=extra[k]; return src[key]
        return o1[k] if out.startswith('m1') else o2[k]
    t=re.sub(r'\{\{SVG:([^}]+)\}\}',r,t)
    assert '{{' not in t
    open(out,'w').write(t)
if sys.argv[1]=='m1': fill('m1_body.new.html','m1_body.html',{'usage':(o2,'bab-12')})
else:
    o1k={'k':o1['bab-8'].replace('rf9','rfk9')}
    fill('m2_body.new.html','m2_body.html',{'kantor':(o1k,'k')})
print('ok')
