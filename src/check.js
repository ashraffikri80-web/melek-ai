const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1500);
const info=await p.evaluate(()=>({h:document.body.scrollHeight,cek:document.querySelectorAll('.cek .ck-q').length,demos:document.querySelectorAll('.demo').length,toc:document.querySelectorAll('#tocList a').length}));
console.log(JSON.stringify(info),'errors:',errs);
for(const id of (process.argv[3]||'').split(',').filter(Boolean)){await p.evaluate(i=>document.getElementById(i).scrollIntoView(),id);await p.waitForTimeout(3500);await p.screenshot({path:'/tmp/shot-'+id+'.png'});}
await b.close()})();
