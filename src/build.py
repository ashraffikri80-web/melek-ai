import sys,re
def build(n,out,qr):
    h=open(n+'_head.html').read().replace('/*CSS*/',open(n+'.full.css').read())
    b=open(n+'_body.html').read()
    js=('<script>'+open('qrlib.js').read()+'</script>\n' if qr else '')+'<script>'+open(n+'_app.js').read()+'</script>\n'
    b=b.replace('</body>',js+'</body>')
    open(out,'w').write(h+b)
build('m1','/home/user/melek-ai/index.html',False)
build('m2','/home/user/melek-ai/lanjutan/index.html',True)
print('ok')
