
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ph(s){return esc(s).replace(/\[([^\]]+)\]/g,'<span class="ph">[$1]</span>')}
var store={get:function(k,d){try{var v=localStorage.getItem("melekai2:"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem("melekai2:"+k,JSON.stringify(v))}catch(e){}}};
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var tT;function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tT);tT=setTimeout(function(){t.classList.remove("on")},1900)}

/* ---------- top bar: toc, progress, where ---------- */
var navs=$$("[data-nav]");
$("#tocList").innerHTML=navs.map(function(s){var lab=s.dataset.nav,m=lab.match(/^(\d+) · (.*)$/);return '<a href="#'+s.id+'" data-t="'+s.id+'"><span class="n">'+(m?m[1]:"·")+'</span><span>'+esc(m?m[2]:lab)+'</span><span class="t">'+(s.querySelector(".pg")?esc(s.querySelector(".pg").textContent.split(" · ")[0]):"")+'</span></a>'}).join("");
var toc=$("#toc"),tb=$("#tocBtn");
function openToc(o){toc.hidden=!o;tb.setAttribute("aria-expanded",o?"true":"false");if(o)$("#tocClose").focus()}
tb.addEventListener("click",function(){openToc(true)});$("#tocClose").addEventListener("click",function(){openToc(false)});
toc.addEventListener("click",function(e){if(e.target===toc||e.target.closest("a"))openToc(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!toc.hidden)openToc(false)});
var bb=$("#bigBtn");function big(o){document.documentElement.classList.toggle("big",o);bb.setAttribute("aria-pressed",o?"true":"false")}big(store.get("big",false));
bb.addEventListener("click",function(){var o=bb.getAttribute("aria-pressed")!=="true";big(o);store.set("big",o)});
var ticking=false;
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight;$("#prog").style.width=(max>0?h.scrollTop/max*100:0)+"%";
  var cur=navs[0];for(var i=0;i<navs.length;i++){if(navs[i].getBoundingClientRect().top<120)cur=navs[i]}
  var lab=cur.id==="sampul"?"Panduan pelatihan · 9 Desember 2026":cur.dataset.nav;$("#where").textContent=lab;
  $$("#tocList a").forEach(function(a){a.classList.toggle("cur",a.dataset.t===cur.id)});
})}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* ---------- copy ---------- */
function selText(el){try{var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}}
function copy(text,el){var fail=function(){if(el)selText(el);toast("Teks sudah dipilih. Tekan lama lalu pilih Salin.")};
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){toast("Tersalin. Tempel di aplikasi AI.")},fail);else fail()}catch(e){fail()}}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-copy]");if(b){var sel=b.dataset.copy,el=sel?$(sel):null;if(!el){var c=b.closest(".card,.li");el=c&&c.querySelector(".prompt")}if(el)copy(el.textContent,el);return}
  var c2=e.target.closest("[data-copytext]");if(c2)copy(c2.dataset.copytext,null);
});

/* ---------- agenda ---------- */
var AG=[["07.30","Registrasi, kartu hadir, tes awal","sebelum",""],["08.00","Pembukaan dan orientasi","selamat",""],["08.15","Konsep dasar AI","bab-1","pandan"],["08.50","Akses dan antarmuka","bab-2","secang"],["09.15","Rekayasa prompt PIKAT","bab-3","kunyit"],["10.15","Rehat","",""],["10.30","Prompt bahasa Inggris","bab-4","nila"],["11.10","Peta alat AI","bab-5","lumut"],["11.50","Ishoma","",""],["12.50","Etika dan pelindungan data","bab-6","kayu"],["13.15","Kuota, token, dan efisiensi","bab-7","pandan"],["13.50","AI untuk pembelajaran","bab-8","soga"],["14.35","Kantor agen AI","bab-9","tarum"],["15.15","Rehat","",""],["15.25","Permainan edukatif","bab-10","secang"],["16.00","Absensi kreatif","bab-11","pandan"],["16.20","Tes akhir dan rencana tindak lanjut","bab-13","nila"],["16.50","Penutupan","",""]];
$("#agendaList").innerHTML=AG.map(function(a){return '<div class="ag'+(a[2]?'':' brk')+'"><span class="tm">'+a[0]+'</span><span>'+(a[3]?'<span class="sw" style="background:var(--'+a[3]+')"></span>':'')+(a[2]?'<a href="#'+a[2]+'">'+esc(a[1])+'</a>':esc(a[1]))+'</span></div>'}).join("");

/* ---------- decks ---------- */
function initDeck(d){
  if(d._u){d._u();return}
  var tr=$(".track",d),nav=document.createElement("div");nav.className="dnav";
  nav.innerHTML='<button type="button" aria-label="Sebelumnya">←</button><div class="dots" aria-hidden="true"></div><span class="count"></span><button type="button" aria-label="Berikutnya">→</button>';
  d.appendChild(nav);var pv=nav.children[0],dots=nav.children[1],cn=nav.children[2],nx=nav.children[3];
  function cs(){return Array.prototype.slice.call(tr.children)}
  function idx(){var c=cs(),L=tr.getBoundingClientRect().left,b=0,bd=1e9;c.forEach(function(x,i){var dd=Math.abs(x.getBoundingClientRect().left-L);if(dd<bd){bd=dd;b=i}});if(tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4)b=c.length-1;return b}
  function go(i){var c=cs();i=Math.max(0,Math.min(c.length-1,i));if(c[i])tr.scrollTo({left:c[i].offsetLeft-c[0].offsetLeft,behavior:RM?"auto":"smooth"})}
  function u(){var c=cs(),i=idx();if(dots.children.length!==c.length)dots.innerHTML=c.map(function(){return"<i></i>"}).join("");Array.prototype.forEach.call(dots.children,function(x,j){x.classList.toggle("on",j===i)});cn.textContent=c.length?(i+1)+"/"+c.length:"";pv.disabled=i<=0;nx.disabled=i>=c.length-1;nav.hidden=c.length<2}
  d._u=u;pv.addEventListener("click",function(){go(idx()-1)});nx.addEventListener("click",function(){go(idx()+1)});
  var t;tr.addEventListener("scroll",function(){clearTimeout(t);t=setTimeout(u,60)},{passive:true});
  tr.setAttribute("tabindex","0");tr.setAttribute("aria-roledescription","korsel");
  tr.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){e.preventDefault();go(idx()+1)}if(e.key==="ArrowLeft"){e.preventDefault();go(idx()-1)}});
  window.addEventListener("resize",u);u();
}

/* ---------- sorter ---------- */
var SORT={
 bisa:{l:"Tidak",r:"Dapat",items:[
  ["Meringkas teks lima halaman dalam satu menit","r","Ini kekuatan utama AI teks. Ringkasan tetap perlu dibaca ulang."],
  ["Mengetahui nilai ulangan peserta didik Bapak/Ibu minggu lalu","l","AI hanya mengetahui informasi yang diberikan dalam percakapan. Data nilai peserta didik juga sebaiknya tidak diberikan."],
  ["Membuat 10 soal pilihan ganda tentang pecahan","r","Dapat, dan cepat. Kunci jawaban tetap harus diperiksa."],
  ["Selalu benar soal tanggal, angka, dan nama tokoh","l","AI dapat mengarang dengan sangat yakin. Fakta seperti ini wajib diverifikasi."],
  ["Menjelaskan fotosintesis dengan contoh sawah","r","Dapat. Mintalah contoh yang dekat dengan kehidupan peserta didik."],
  ["Mengetahui sejarah desa kita tanpa diceritakan","l","Untuk hal yang sangat lokal, AI sering tidak mengetahuinya tetapi tetap menjawab. Berikan faktanya terlebih dahulu."]]},
 etis:{l:"Tidak tepat",r:"Tepat",items:[
  ["Menempelkan daftar nilai lengkap dengan nama peserta didik agar AI menyusun deskripsi rapor","l","Samarkan terlebih dahulu: Peserta A, B, C. Nama asli dipasang kembali setelahnya."],
  ["Meminta AI menyusun tiga versi soal untuk kemampuan peserta didik yang berbeda","r","Pemanfaatan yang sangat baik: diferensiasi menjadi jauh lebih cepat."],
  ["Mengunggah foto peserta didik untuk diubah menjadi kartun","l","Foto anak adalah data pribadi. Diperlukan izin orang tua, dan sebaiknya tidak diunggah."],
  ["Menyalin fakta sejarah dari AI ke modul tanpa dicek","l","Cocokkan terlebih dahulu dengan buku teks atau sumber resmi."],
  ["Meminta AI merapikan ejaan surat undangan rapat wali murid","r","Aman: tidak memuat data sensitif dan mudah diperiksa."],
  ["Peserta didik memakai AI untuk menulis esai lalu mengakuinya sebagai tulisan sendiri","l","Ini masalah kejujuran akademik. Arahkan peserta didik memakai AI untuk ide dan umpan balik, lalu menulis sendiri."],
  ["Memberi tahu peserta didik bahwa kuis hari ini disusun dengan bantuan AI","r","Dianjurkan. Peserta didik belajar bahwa AI digunakan secara terbuka."],
  ["Memasukkan NIK dan nomor telepon warga untuk daftar penerima bantuan","l","Tidak boleh. NIK dan nomor telepon adalah data pribadi yang dilindungi."]]}
};
function initSorter(root){
  var cfg=SORT[root.dataset.sorter],i=0,ok=0,lock=false;
  root.innerHTML='<div class="sstage"></div><div class="sbt"><button class="btn o" type="button">← '+cfg.l+'</button><button class="btn" type="button">'+cfg.r+' →</button></div><div aria-live="polite" class="fw"></div><div class="score ui small"></div>';
  var st=$(".sstage",root),fw=$(".fw",root),sc=$(".score",root),bt=$$(".sbt button",root);
  function draw(){fw.innerHTML="";lock=false;bt.forEach(function(b){b.disabled=false});sc.textContent="Kartu "+Math.min(i+1,cfg.items.length)+" dari "+cfg.items.length+" · tepat "+ok;
    if(i>=cfg.items.length){st.innerHTML='<div class="sc" style="cursor:default"><span class="sub">Selesai</span><p class="q">Tepat '+ok+' dari '+cfg.items.length+'</p><p class="ui small muted">Diskusikan kartu yang paling membingungkan dengan rekan di sebelah.</p><button class="btn o s" type="button" style="align-self:flex-start;margin-top:auto">Ulangi</button></div>';$(".sc .btn",st).addEventListener("click",function(){i=0;ok=0;draw()});bt.forEach(function(b){b.disabled=true});return}
    st.innerHTML=(cfg.items[i+1]?'<div class="sc u" aria-hidden="true"></div>':'')+'<div class="sc top" tabindex="0"><span class="sub">'+(i+1)+' / '+cfg.items.length+'</span><p class="q">'+esc(cfg.items[i][0])+'</p><p class="ui small muted" style="margin-top:auto">← '+cfg.l+' · '+cfg.r+' →</p></div>';drag($(".top",st))}
  function ans(s){if(lock)return;lock=true;bt.forEach(function(b){b.disabled=true});var it=cfg.items[i],g=s===it[1];if(g)ok++;var c=$(".top",st);c.style.transition="transform .3s,opacity .3s";c.style.transform="translateX("+(s==="r"?"":"-")+"120%) rotate("+(s==="r"?"":"-")+"10deg)";c.style.opacity="0";
    fw.innerHTML='<div class="fb '+(g?'ok':'no')+'"><strong>'+(g?'Benar':'Kurang tepat')+' · jawabannya '+(it[1]==="r"?cfg.r:cfg.l)+'</strong><span>'+esc(it[2])+'</span><button class="btn s" type="button" style="align-self:flex-start">Kartu berikutnya</button></div>';
    sc.textContent="Kartu "+(i+1)+" dari "+cfg.items.length+" · tepat "+ok;var nb=$(".fb .btn",fw);nb.addEventListener("click",function(){i++;draw()});nb.focus({preventScroll:true})}
  function drag(c){var x0=null,dx=0;c.addEventListener("pointerdown",function(e){if(lock)return;x0=e.clientX;dx=0;try{c.setPointerCapture(e.pointerId)}catch(_){}c.style.transition="none"});
    c.addEventListener("pointermove",function(e){if(x0===null)return;dx=e.clientX-x0;c.style.transform="translateX("+dx+"px) rotate("+dx/18+"deg)"});
    function end(){if(x0===null)return;x0=null;if(Math.abs(dx)>80)ans(dx>0?"r":"l");else{c.style.transition="transform .2s";c.style.transform=""}}
    c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end);c.addEventListener("keydown",function(e){if(e.key==="ArrowRight")ans("r");if(e.key==="ArrowLeft")ans("l")})}
  bt[0].addEventListener("click",function(){ans("l")});bt[1].addEventListener("click",function(){ans("r")});draw();
}

/* ---------- quiz ---------- */
var QZ=[
 ["AI seperti ChatGPT menyusun jawabannya dengan cara…",["Mencari di satu buku besar","Memperkirakan potongan kata berikutnya berdasarkan pola dari banyak teks","Meneruskan pertanyaan kepada manusia"],1,"AI teks memperkirakan potongan kata (token) berikutnya yang paling mungkin, berulang kali."],
 ["Istilah “halusinasi” pada AI berarti…",["AI menolak menjawab","AI memberikan jawaban karangan yang terdengar meyakinkan","AI sedang mengalami gangguan"],1,"Oleh karena itu, fakta dan angka dari AI wajib diverifikasi."],
 ["Huruf K dalam kerangka PIKAT adalah…",["Kunci","Kalimat","Konteks"],2,"Konteks: untuk siapa, di mana, dan dalam kondisi apa."],
 ["Prompt mana yang paling jelas?",["Buatkan soal.","Buatkan soal IPA yang bagus.","Buatkan 10 soal pilihan ganda tentang siklus air untuk kelas 4, dalam tabel beserta kunci."],2,"Prompt tersebut menyebutkan jumlah, topik, kelas, dan bentuk hasil."],
 ["Mengapa prompt bahasa Inggris sering memberikan hasil lebih rinci?",["AI paling banyak belajar dari teks berbahasa Inggris","AI tidak memahami bahasa Indonesia","Prompt bahasa Inggris selalu lebih pendek"],0,"AI tetap lancar berbahasa Indonesia, tetapi istilah Inggris sering ditangkap lebih tepat, terutama untuk gambar dan video."],
 ["Data mana yang TIDAK boleh dimasukkan ke AI?",["Topik pelajaran minggu depan","Nama lengkap peserta didik beserta nilai dan alamatnya","Contoh soal dari buku teks"],1,"Data pribadi peserta didik disamarkan atau tidak dimasukkan sama sekali."],
 ["Satuan hitung yang dipakai AI untuk mengukur pemakaian disebut…",["Piksel","Token","Kuota data seluler"],1,"Pertanyaan, lampiran, dan jawaban AI dihitung dalam token."],
 ["Kebiasaan mana yang paling menghemat kuota?",["Mengirim perbaikan satu per satu dalam banyak pesan","Melanjutkan semua topik di satu percakapan panjang","Menggabungkan beberapa perbaikan dalam satu pesan yang jelas"],2,"Pesan yang lengkap mengurangi bolak-balik. Percakapan panjang dibaca ulang setiap kali pesan dikirim."],
 ["Dalam kantor agen AI, divisi kendali mutu bertugas…",["Membuat gambar","Memeriksa fakta, bahasa, dan kesesuaian sebelum hasil diserahkan","Mengirim surel tanpa izin"],1,"Seperti peninjau senior di firma hukum, kendali mutu memastikan hasil layak sebelum digunakan."],
 ["Peserta didik terbukti menyalin esai dari AI. Langkah terbaik adalah…",["Melarang semua AI di sekolah","Mengajak berdialog, lalu merancang tugas agar AI digunakan secara jujur","Membiarkannya"],1,"Bangun keterbukaan dan rancang tugas yang menuntut proses berpikir peserta didik."]
];
function initQuiz(root){
  var key="quiz-"+root.dataset.quiz,ans=store.get(key,{}),pre=root.dataset.quiz;
  root.innerHTML=QZ.map(function(q,qi){return '<div class="qi"><fieldset><legend>'+(qi+1)+'. '+esc(q[0])+'</legend>'+q[1].map(function(o,oi){var id=pre+"q"+qi+"o"+oi;return '<label class="opt" for="'+id+'"><input type="radio" name="'+pre+'q'+qi+'" id="'+id+'" value="'+oi+'"><span>'+esc(o)+'</span></label>'}).join("")+'<p class="qx" hidden></p></fieldset></div>'}).join("")+'<p class="score" aria-live="polite"></p>';
  function show(){var n=0,c=0;QZ.forEach(function(q,qi){var v=ans[qi],box=$$(".qi",root)[qi];
    $$("input",box).forEach(function(inp){var oi=+inp.value,lb=inp.closest(".opt");inp.checked=v===oi;lb.classList.remove("right","wrong");if(v!==undefined){if(oi===q[2])lb.classList.add("right");else if(oi===v)lb.classList.add("wrong")}});
    var x=$(".qx",box);if(v!==undefined){n++;if(v===q[2])c++;x.hidden=false;x.textContent=(v===q[2]?"Benar. ":"Belum tepat. ")+q[3]}else x.hidden=true});
    $(".score",root).textContent=n?"Terjawab "+n+"/10 · benar "+c:"";store.set(key+"-s",n===10?c:null);if(pre==="post")cmp()}
  root.addEventListener("change",function(e){var m=e.target.name.match(/q(\d+)$/);if(!m)return;ans[+m[1]]=+e.target.value;store.set(key,ans);show()});show();
}
function cmp(){var a=store.get("quiz-pre-s",null),b=store.get("quiz-post-s",null),el=$("#cmp");if(b===null){el.hidden=true;return}el.hidden=false;el.innerHTML="<strong>Tes awal "+(a===null?"–":a)+"/10 → tes akhir "+b+"/10</strong><span>"+(a!==null&&b>a?"Terdapat peningkatan. Terima kasih telah mengikuti matrikulasi hingga selesai.":"Terima kasih telah mengikuti matrikulasi hingga selesai. Pelajari kembali bab yang masih belum dipahami.")+"</span>"}

/* ---------- kartu hadir ---------- */
function kode(){var c="ABCDEFGHJKMNPQRSTUVWXYZ23456789",s="";for(var i=0;i<4;i++)s+=c[Math.floor(Math.random()*c.length)];return "MAI-"+s}
function kartu(k){var o=$("#kartuOut");if(!k){o.innerHTML="";$("#hadirForm").hidden=false;return}
  o.innerHTML='<div class="kartu"><div class="stamp">HADIR<br>'+esc(k.jam)+'</div><span class="sub">Kartu hadir · Kelas Melek AI</span><span class="kn">'+esc(k.nama)+'</span><span class="ui small">'+esc(k.peran)+(k.asal?' · '+esc(k.asal):'')+'</span><span class="kc">'+esc(k.kode)+'</span><div class="kl"><b>Pengalaman AI:</b> '+esc(k.rasa)+'</div>'+(k.mau?'<div class="kl"><b>Ingin membuat:</b> '+esc(k.mau)+'</div>':'')+'</div><pre class="prompt" id="kartuTxt" hidden></pre><div class="row" style="margin-top:12px"><button class="btn" type="button" data-copy="#kartuTxt">Salin untuk grup WhatsApp</button><button class="btn o" type="button" id="kUbah">Ubah</button></div><p class="ui small muted" style="margin-top:6px">Tunjukkan kartu ini kepada panitia, atau tempelkan teksnya di grup WhatsApp kegiatan.</p>';
  $("#kartuTxt").textContent="HADIR · "+k.nama+(k.asal?" · "+k.asal:"")+" · "+k.peran+" · "+k.jam+" · "+k.kode+(k.mau?"\nIngin membuat: "+k.mau:"");
  $("#kUbah").addEventListener("click",function(){kartu(null);$("#hNama").focus()});$("#hadirForm").hidden=true}
(function(){var k=store.get("kartu",null);if(k){$("#hNama").value=k.nama;$("#hAsal").value=k.asal||"";$("#hPeran").value=k.peran;$("#hRasa").value=k.rasa;$("#hMau").value=k.mau||""}kartu(k);
  $("#hadirForm").addEventListener("submit",function(e){e.preventDefault();var n=$("#hNama").value.trim();if(!n){$("#hNama").focus();return}var d=new Date(),old=store.get("kartu",null);
    var k={nama:n,asal:$("#hAsal").value.trim(),peran:$("#hPeran").value,rasa:$("#hRasa").value,mau:$("#hMau").value.trim(),jam:("0"+d.getHours()).slice(-2)+"."+("0"+d.getMinutes()).slice(-2),kode:old&&old.kode||kode()};store.set("kartu",k);kartu(k);toast("Kartu hadir dicetak")})})();

/* ---------- Bab 1 ---------- */
(function(){
  var W=[["sabar",34],["peduli",21],["mendengarkan",17],["kreatif",12],["tegas",9],["pintar",7]];
  $("#nwOpts").innerHTML=W.slice().sort(function(a,b){return a[0]<b[0]?-1:1}).map(function(w){return '<button class="chip" type="button" data-w="'+w[0]+'">'+w[0]+'</button>'}).join("");
  $("#nwOpts").addEventListener("click",function(e){var b=e.target.closest("[data-w]");if(!b)return;var p=b.dataset.w;$$("#nwOpts .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
    $("#nwBars").hidden=false;$("#nwNote").hidden=false;
    $("#nwBars").innerHTML=W.map(function(w){return '<div class="nwr'+(w[0]===p?' p':'')+'"><span>'+w[0]+(w[0]===p?' ← pilihan Bapak/Ibu':'')+'</span><div class="nwb"><i data-w="'+w[1]+'"></i></div><span>'+w[1]+'%</span></div>'}).join("");
    requestAnimationFrame(function(){requestAnimationFrame(function(){$$("#nwBars i").forEach(function(i){i.style.width=i.dataset.w*2.5+"%"})})})});
  var F=[["AI mengetahui segalanya","m","Mitos","Pengetahuannya terbatas pada data latihan dan dapat mengarang bila tidak mengetahui jawabannya."],["Hasil AI tetap harus diperiksa","f","Fakta","Selalu, terutama fakta, angka, kutipan, dan kunci jawaban."],["AI akan menggantikan guru","m","Mitos","AI mempercepat persiapan. Keteladanan, relasi, dan penilaian tetap menjadi tugas pendidik."],["Permintaan yang jelas memberi hasil lebih baik","f","Fakta","Itulah inti rekayasa prompt di Bab 3."],["AI benar-benar memahami perasaan kita","m","Mitos","AI meniru bahasa yang terdengar peduli, tetapi tidak memiliki perasaan."],["AI hanya mengerti bahasa Inggris","m","Mitos","AI populer lancar berbahasa Indonesia. Untuk bahasa daerah, cobalah dan periksa hasilnya."],["Jawaban AI bisa berbeda walau pertanyaannya sama","f","Fakta","AI menyusun jawaban baru setiap kali. Jika kurang sesuai, minta ulang atau perbaiki."]];
  $("#flipTrack").innerHTML=F.map(function(f){return '<button class="flip" type="button" aria-pressed="false"><span class="f fr"><span class="sub">Mitos atau fakta?</span><span class="q">'+esc(f[0])+'</span><span class="h">Ketuk untuk membalik</span></span><span class="f bk"><span class="vd '+f[1]+'">'+f[2]+'</span><span class="ui small">'+esc(f[3])+'</span><span class="h">Ketuk lagi untuk kembali</span></span></button>'}).join("");
  $("#flipTrack").addEventListener("click",function(e){var b=e.target.closest(".flip");if(!b)return;var o=!b.classList.contains("on");b.classList.toggle("on",o);b.setAttribute("aria-pressed",o?"true":"false")});
  function uji(){var n=["#uq1","#uq2","#uq3"].filter(function(s){return $(s).checked}).length,o=$("#ujiOut"),t=$("#ujiT").value.trim()||"Tugas ini";o.className="fb "+(n===3?"ok":"no");
    o.innerHTML=n===3?"<strong>Layak dibantu AI.</strong><span>"+esc(t)+" aman dan dapat diperiksa sendiri. Gunakan kerangka PIKAT di Bab 3.</span>":"<strong>"+n+" dari 3.</strong><span>"+(n===2?"Dapat dibantu AI dengan hati-hati. Penuhi terlebih dahulu syarat yang belum tercentang.":"Sebaiknya dikerjakan sendiri, atau dipecah menjadi bagian kecil yang aman untuk AI.")+"</span>"}
  ["#uq1","#uq2","#uq3","#ujiT"].forEach(function(s){$(s).addEventListener("input",uji);$(s).addEventListener("change",uji)});uji();
})();

/* ---------- Bab 3: PIKAT builder ---------- */
(function(){
  var P={sd:["Kamu adalah guru SD berpengalaman yang pandai menjelaskan dengan contoh kehidupan desa.","Buatkan 10 soal pilihan ganda tentang siklus air.","Untuk murid kelas 4 di desa pertanian. Sebagian murid belum lancar membaca.","Kalimat soal maksimal 15 kata. Sertakan 2 soal penalaran. Hindari istilah asing.","Tabel: nomor, soal, pilihan A–D, kunci, alasan singkat."],
   smp:["Kamu adalah guru Bahasa Indonesia SMP yang sabar dan memberi umpan balik membangun.","Beri umpan balik untuk paragraf deskripsi murid di bawah ini dan tunjukkan 2 contoh perbaikan kalimat.","Murid kelas 7 yang baru belajar menulis teks deskripsi tentang tempat di desanya.","Jangan menulis ulang seluruh paragraf. Mulai dengan satu pujian yang spesifik. Bahasa ramah.","Tiga bagian: Yang sudah bagus, Yang bisa diperbaiki, Contoh perbaikan.\n\n[tempel paragraf murid di sini, tanpa nama]"],
   umum:["Kamu adalah penulis promosi untuk usaha kecil di desa.","Tuliskan 3 pilihan caption WhatsApp untuk menjual keripik singkong buatan rumah.","Pembelinya tetangga dan warga desa sekitar. Harga Rp10.000 per bungkus, pesan antar setiap Sabtu.","Maksimal 50 kata per caption. Bahasa akrab, tanpa klaim kesehatan.","Tiga caption bernomor, masing-masing diakhiri satu ajakan memesan."],
   desa:["Kamu adalah sekretaris desa yang menulis dengan bahasa resmi tetapi mudah dipahami warga.","Buatkan pengumuman kerja bakti membersihkan saluran air.","Untuk ditempel di balai desa dan dikirim ke grup WhatsApp RT. Kegiatan hari Minggu pukul 07.00, kumpul di balai desa.","Maksimal 120 kata. Sebutkan alat yang perlu dibawa. Nada mengajak, bukan memerintah.","Judul, isi, lalu satu baris penutup berisi kontak panitia: [nama dan nomor panitia]."]};
  var ids=["#pkP","#pkI","#pkK","#pkA","#pkT"],sv=store.get("pikat",null);if(sv)ids.forEach(function(s,i){$(s).value=sv[i]||""});
  function b(){var v=ids.map(function(s){return $(s).value.trim()});$$("#pkM span").forEach(function(sp,i){sp.classList.toggle("on",!!v[i])});var l=v.filter(Boolean);$("#pkOut").textContent=l.length?l.join("\n\n"):"Isi kolom di samping, atau tekan salah satu contoh.";store.set("pikat",v)}
  ids.forEach(function(s){$(s).addEventListener("input",b)});
  $$("[data-preset]").forEach(function(x){x.addEventListener("click",function(){P[x.dataset.preset].forEach(function(t,i){$(ids[i]).value=t});b();toast("Contoh telah diisi. Sesuaikan dengan kebutuhan.")})});b();
  var FX=["Buat lebih singkat.","Ganti contohnya dengan kehidupan di desa.","Sesuaikan untuk peserta didik yang belum lancar membaca.","Tambahkan kunci jawaban dan pembahasan.","Ubah menjadi tabel.","Apa yang masih kurang dari jawabanmu? Perbaiki.","Beri 3 pilihan lain yang berbeda.","Jelaskan seperti kepada anak kelas 3 SD."];
  $("#fixChips").innerHTML=FX.map(function(f){return '<button class="chip" type="button" data-copytext="'+esc(f)+'">'+esc(f)+'</button>'}).join("");
})();

/* ---------- Bab 4 ---------- */
(function(){var ids=["#dfJ","#dfM","#dfT","#dfB","#dfW"];function b(){var v=ids.map(function(s){return $(s).value.trim()||"…"});
  $("#dfOut").textContent="Ubahlah permintaan saya di bawah ini menjadi prompt bahasa Inggris yang jelas dan lengkap (role, task, context, rules, output format).\n\nApabila ada informasi penting yang kurang, misalnya kemampuan peserta didik atau sarana kelas, ajukan paling banyak 3 pertanyaan terlebih dahulu. Setelah saya menjawab, tuliskan prompt dalam satu blok agar mudah disalin. Akhiri prompt dengan kalimat: Write the final answer in Bahasa Indonesia.\n\nPermintaan saya: Saya guru "+v[1]+" "+v[0]+". Saya ingin menyusun "+v[3]+" tentang "+v[2]+", durasi "+v[4]+". Peserta didik saya tinggal di desa."}
  ids.forEach(function(s){$(s).addEventListener("input",b);$(s).addEventListener("change",b)});b()})();

/* ---------- Bab 5: tools ---------- */
var TOOLS=[
 {n:"ChatGPT",m:"OpenAI",c:["teks","gambar"],w:"Asisten tanya jawab serbaguna, juga baik untuk mengubah permintaan menjadi prompt bahasa Inggris. Dapat dicoba tanpa akun dengan fitur terbatas.",p:"Ubahlah permintaan saya menjadi prompt bahasa Inggris yang lengkap, lalu jalankan dan jawab dalam bahasa Indonesia: cerita pendek bertema gotong royong untuk kelas 3 SD."},
 {n:"Gemini",m:"Google",c:["teks","gambar","dok"],w:"Masuk dengan akun Google yang sudah ada di ponsel Android. Dapat dibuat menjadi asisten khusus melalui fitur Skills (pengganti Gems sejak November 2026).",p:"Buat rencana kegiatan 1 minggu untuk tema “Air di Desaku” bagi kelas 2 SD, dalam tabel per hari."},
 {n:"Meta AI",m:"Meta · di WhatsApp",c:["teks","gambar"],w:"Tersedia langsung di WhatsApp tanpa aplikasi baru, dan dapat dipanggil di grup.",p:"Jelaskan perbedaan pecahan senilai dengan contoh membagi kue bolu, untuk anak kelas 4."},
 {n:"Claude",m:"Anthropic",c:["teks","kuis","dok"],w:"Unggul untuk tulisan panjang, dan dapat membuat halaman atau permainan kecil langsung di percakapan. Memerlukan akun; Proyek dan Skill tersedia untuk akun gratis.",p:"Buatkan kuis 5 soal tentang bagian tumbuhan dalam bentuk halaman interaktif yang bisa dimainkan di HP."},
 {n:"Copilot",m:"Microsoft",c:["teks","gambar"],w:"Percakapan dan pembuatan gambar. Laporan pengguna Juli 2026 menyebutkan kini diperlukan masuk akun.",p:"Buatkan gambar ilustrasi sederhana: anak-anak menanam padi di sawah, gaya buku cerita anak, warna cerah."},
 {n:"NotebookLM",m:"Google",c:["dok"],w:"Unggah PDF atau catatan; jawaban merujuk ke dokumen Bapak/Ibu. Dapat membuat ringkasan audio, slide, dan video ringkas. Batas pemakaiannya dipulihkan setiap lima jam sejak September 2026.",p:"(Setelah mengunggah buku panduan) Buat 10 pertanyaan pemahaman dari Bab 2 beserta halaman rujukannya."},
 {n:"Perplexity",m:"Perplexity AI",c:["dok"],w:"Menjawab sambil menampilkan tautan sumber, sehingga mudah diverifikasi.",p:"Apa saja manfaat kebun sekolah untuk pembelajaran IPA SD? Sertakan sumbernya."},
 {n:"Canva",m:"Canva",c:["gambar","slide"],w:"Desain poster, LKPD, dan slide, dengan fitur AI untuk teks dan gambar. Ada program khusus pendidikan.",p:"(Di fitur AI Canva) Buat presentasi 6 slide tentang daur hidup kupu-kupu untuk kelas 3."},
 {n:"Gamma",m:"Gamma",c:["slide"],w:"Mengubah satu paragraf ide menjadi presentasi lengkap.",p:"Presentasi 8 slide: Cara Menghemat Air di Rumah, untuk sosialisasi warga desa, bahasa sederhana."},
 {n:"Kahoot!",m:"Kahoot!",c:["kuis"],w:"Kuis permainan untuk satu kelas sekaligus. Fitur soal AI tergantung paket.",p:"(Buat soal dengan AI chat dulu) 10 soal benar/salah tentang sumber energi, format: pernyataan | B/S."},
 {n:"Google Forms",m:"Google",c:["kuis"],w:"Bukan AI, tetapi pasangan yang sangat baik: AI menyusun soal, Forms menampung jawaban dan skor.",p:"Buatkan 10 soal pilihan ganda tentang norma di masyarakat, format siap ditempel ke Google Forms."}];
(function(){var CAT=[["semua","Semua"],["teks","Percakapan"],["gambar","Gambar"],["dok","Dokumen & riset"],["slide","Presentasi"],["kuis","Kuis & game"]],cur="semua";
  $("#toolF").innerHTML=CAT.map(function(c){return '<button class="chip" type="button" data-cat="'+c[0]+'" aria-pressed="'+(c[0]===cur)+'">'+c[1]+'</button>'}).join("");
  function d(){$("#toolTrack").innerHTML=TOOLS.filter(function(t){return cur==="semua"||t.c.indexOf(cur)>-1}).map(function(t){return '<article class="card tool"><span class="mk">'+esc(t.m)+'</span><h4>'+esc(t.n)+'</h4><p class="ui small">'+esc(t.w)+'</p><span class="sub" style="margin-top:4px">Coba ini</span><pre class="prompt">'+esc(t.p)+'</pre><div class="row" style="margin-top:auto"><button class="btn o s" type="button" data-copy="">Salin</button><span class="tag v">cek ulang</span></div></article>'}).join("");$("#toolTrack").scrollLeft=0;var dk=$("#toolDeck");dk._u&&dk._u()}
  $("#toolF").addEventListener("click",function(e){var b=e.target.closest("[data-cat]");if(!b)return;cur=b.dataset.cat;$$("#toolF .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});d()});d()})();

/* ---------- Bab 7 recipes ---------- */
var REC=[["Diferensiasi 3 tingkat","Satu materi, tiga tingkat kesulitan.","Kamu adalah guru [mapel] untuk [kelas]. Buat 3 versi lembar latihan tentang [topik]:\n- Versi A untuk murid yang masih kesulitan (contoh konkret, langkah kecil)\n- Versi B untuk murid rata-rata\n- Versi C untuk murid yang cepat paham (soal penalaran)\nMasing-masing 5 soal. Tampilkan dalam tiga bagian terpisah beserta kuncinya."],
 ["Kuis cepat + kunci","Pembuka atau penutup pelajaran.","Buatkan 10 soal [pilihan ganda/benar-salah] tentang [topik] untuk [kelas]. Gunakan contoh dari kehidupan di desa. Sertakan kunci jawaban dan satu kalimat pembahasan untuk tiap soal. Tampilkan dalam tabel."],
 ["LKPD berbasis kegiatan","Murid bergerak dan mengamati.","Kamu adalah guru [mapel] yang kreatif. Susun LKPD untuk [kelas] tentang [topik] dengan kegiatan mengamati lingkungan sekitar sekolah. Isi: tujuan, alat dan bahan yang mudah didapat di desa, langkah kegiatan, tabel pengamatan, dan 3 pertanyaan refleksi. Waktu [durasi]."],
 ["Rubrik penilaian","Penilaian adil dan mudah dijelaskan.","Buatkan rubrik penilaian untuk tugas [jenis tugas] kelas [kelas]. Gunakan 4 kriteria dan 4 tingkat (Perlu bimbingan, Cukup, Baik, Sangat baik). Deskripsi tiap sel singkat dan bisa dipahami murid. Tampilkan dalam tabel."],
 ["Umpan balik tulisan","Membangun, tanpa nama murid.","Berikut tulisan seorang murid kelas [kelas] (nama sudah dihapus). Beri umpan balik: 1 hal yang sudah bagus, 2 hal yang bisa diperbaiki beserta contohnya. Bahasa ramah dan memotivasi.\n\n[tempel tulisan murid]"],
 ["Cerita bergambar lokal","Tokoh dan tempat dari desa sendiri.","Tulis cerita pendek 300 kata untuk [kelas] tentang [nilai/topik], dengan latar desa [ciri desa: sawah/pantai/kebun]. Tokohnya anak bernama [nama tokoh]. Bagi menjadi 5 adegan, dan untuk tiap adegan tulis satu kalimat deskripsi gambar untuk membuat ilustrasi."]];
$("#recTrack").innerHTML=REC.map(function(r,i){return '<article class="card w"><span class="sub">Resep '+(i+1)+'</span><h4>'+esc(r[0])+'</h4><p class="ui small muted">'+esc(r[1])+'</p><pre class="prompt">'+ph(r[2])+'</pre><div class="row" style="margin-top:auto"><button class="btn s" type="button" data-copy="">Salin resep</button></div></article>'}).join("");
(function(){var bx=$$("#fcList input");function f(){var n=bx.filter(function(b){return b.checked}).length,o=$("#fcOut");o.hidden=n===0;o.className="fb "+(n===5?"ok":"no");o.innerHTML=n===5?"<strong>Siap digunakan di kelas.</strong>":"<strong>"+n+" dari 5 diperiksa.</strong><span>Lengkapi seluruh pemeriksaan sebelum dibagikan kepada peserta didik.</span>"}bx.forEach(function(b){b.addEventListener("change",f)})})();

/* ---------- Bab 8 template ---------- */
var AGENT="PERAN\nKamu adalah [Divisi Penulis] di Kantor Agen AI milik [Bu Rani], guru [kelas 5] di sebuah SD di desa.\n\nTUGAS UTAMA\n[Menyusun ringkasan materi, soal, dan naskah sesuai rencana kerja dari Koordinator.]\n\nMASUKAN YANG DITERIMA\n- Rencana kerja dari Koordinator\n- Bahan riset dari Divisi Riset beserta sumbernya\n\nPROSEDUR KERJA (SOP)\n1. Baca rencana kerja. Jika ada yang kurang jelas, ajukan paling banyak 2 pertanyaan.\n2. Kerjakan hanya bagian yang menjadi tugas divisimu.\n3. Gunakan bahasa yang sesuai untuk [peserta didik kelas 5].\n4. Tandai setiap fakta, angka, atau kutipan dengan [PERLU DICEK].\n5. Serahkan hasil kepada Divisi Kendali Mutu, bukan langsung kepada pengguna.\n\nFORMAT KELUARAN\n[Tabel: bagian, isi, catatan untuk Kendali Mutu]\n\nBATASAN\n- Jangan mengirim surel, mengubah jadwal, atau menghapus berkas tanpa izin [Bu Rani].\n- Jangan menyimpan nama lengkap, NIK, alamat, atau foto peserta didik.\n- Jika tidak yakin, nyatakan ketidakpastian tersebut.";
$("#agentTpl").innerHTML=ph(AGENT);
$("#teamTrack").innerHTML=[["Koordinator","Setara partner pengelola. Menerima permintaan, menyusun rencana kerja, membagi tugas, dan menyerahkan hasil akhir."],["Riset","Mengumpulkan materi dari buku teks, dokumen kurikulum, dan sumber yang dapat diverifikasi. Selalu mencantumkan rujukan."],["Penulis","Menyusun ringkasan, soal, modul ajar, dan naskah berdasarkan bahan riset."],["Desain","Menyusun slide, ilustrasi, dan tampilan permainan sesuai kartu gaya."],["Kendali mutu","Memeriksa fakta, bahasa, kesesuaian kurikulum, dan pelindungan data. Mengembalikan pekerjaan yang belum layak."],["Administrasi","Menamai dan mengarsipkan berkas, menyiapkan jadwal dan draf surel. Tidak mengirim apa pun tanpa izin."]].map(function(r,i){return '<article class="card"><span class="num">'+(i+1)+'</span><h4>'+esc(r[0])+'</h4><p class="ui small">'+esc(r[1])+'</p></article>'}).join("");

/* ---------- Bab 9 game ---------- */
(function(){var G=[["Rumus prompt di pelatihan ini disebut…",["PIKAT","PINTAR","RAPI"],0],["Agar gambar dari AI lebih rinci, prompt sebaiknya…",["Ditulis dalam bahasa Inggris","Sependek mungkin","Ditulis dengan huruf kapital semua"],0],["AI menyebutkan tanggal sejarah. Langkah kita…",["Langsung digunakan","Diverifikasi ke sumber lain","Menghapus percakapan"],1],["Huruf K pada PIKAT berarti…",["Kunci","Kalimat","Konteks"],2],["Nama peserta didik sebaiknya…",["Disamarkan","Ditulis lengkap","Ditulis dengan NIK"],0],["Divisi yang memeriksa hasil sebelum diserahkan adalah…",["Kendali mutu","Desain","Administrasi"],0]];
  var el=$("#game"),i,s,tm,left,T=12;
  function intro(){clearInterval(tm);el.innerHTML='<h4>Kuis Kilat</h4><p>6 soal, '+T+' detik per soal. Semakin cepat menjawab, semakin besar poinnya.</p><div class="row"><button class="btn" style="background:#F8F6F0;color:#1C1B18;border-color:#F8F6F0" type="button" id="gS">Mulai main</button></div>';$("#gS").addEventListener("click",st)}
  function st(){i=0;s=0;q()}
  function q(){if(i>=G.length)return end();var g=G[i];left=T;el.innerHTML='<div class="gh"><span>Soal '+(i+1)+'/'+G.length+'</span><span>Skor '+s+'</span></div><div class="timer"><i></i></div><p class="gq2">'+esc(g[0])+'</p><div class="gopts">'+g[1].map(function(o,j){return '<button type="button" data-o="'+j+'">'+esc(o)+'</button>'}).join("")+'</div>';
    var bar=$(".timer i",el);clearInterval(tm);tm=setInterval(function(){left-=.1;bar.style.width=Math.max(0,left/T*100)+"%";if(left<=0){clearInterval(tm);pick(-1)}},100);
    $(".gopts",el).addEventListener("click",function(e){var b=e.target.closest("[data-o]");if(b)pick(+b.dataset.o)})}
  function pick(j){clearInterval(tm);var g=G[i];$$(".gopts button",el).forEach(function(b,k){b.disabled=true;if(k===g[2])b.classList.add("r");else if(k===j)b.classList.add("x")});if(j===g[2])s+=Math.round(50+50*left/T);setTimeout(function(){i++;q()},1100)}
  function end(){var best=Math.max(store.get("gbest",0),s);store.set("gbest",best);el.innerHTML='<h4>Skor: '+s+'</h4><p>Skor terbaik di perangkat ini: '+best+'. Ajak rekan di sebelah untuk mencoba.</p><div class="row"><button class="btn" style="background:#F8F6F0;color:#1C1B18;border-color:#F8F6F0" type="button" id="gA">Main lagi</button></div>';$("#gA").addEventListener("click",st)}
  intro();
  var GR=[["Kuis Tebak Cepat","Soal muncul satu per satu dengan waktu.","Buatkan permainan kuis dalam satu halaman HTML yang dapat dimainkan di ponsel. Topik: [topik] untuk [kelas]. Isi: [jumlah] soal pilihan ganda, waktu [detik] detik per soal, skor lebih besar bila menjawab cepat, layar akhir menampilkan skor. Warna cerah, tombol besar."],
   ["Cocokkan Pasangan","Istilah dengan artinya.","Buatkan game “cocokkan pasangan” dalam satu halaman HTML untuk HP. Topik: [topik], [kelas]. Ada 8 pasangan [istilah–arti]. Murid mengetuk satu kartu kiri lalu satu kartu kanan; pasangan benar menghilang. Tampilkan waktu dan jumlah salah."],
   ["Ular Tangga Soal","Untuk kelompok di proyektor.","Buatkan game ular tangga dalam satu halaman HTML untuk 2–4 kelompok, ditampilkan di proyektor. Setiap kali pion berhenti di kotak bertanda bintang, muncul soal tentang [topik] untuk [kelas]. Jawaban benar boleh maju 2 kotak. Sertakan 15 soal dan tombol lempar dadu besar."],
   ["Teka-teki Silang","Kata-kata dari materi.","Buatkan teka-teki silang interaktif dalam satu halaman HTML. Topik: [topik], [kelas]. 10 kata mendatar dan menurun dengan petunjuk sederhana. Kotak bisa diisi di HP, ada tombol “Periksa” yang mewarnai jawaban benar."]];
  $("#gameTrack").innerHTML=GR.map(function(r,i){return '<article class="card w"><span class="sub">Resep game '+(i+1)+'</span><h4>'+esc(r[0])+'</h4><p class="ui small muted">'+esc(r[1])+'</p><pre class="prompt">'+ph(r[2])+'</pre><div class="row" style="margin-top:auto"><button class="btn s" type="button" data-copy="">Salin resep</button></div></article>'}).join("");
  var GF=["Permainan tidak muncul. Tampilkan ulang sebagai satu berkas HTML lengkap.","Tombol terlalu kecil di ponsel. Perbesar.","Acak urutan soal setiap kali main.","Tulisan terlalu kecil untuk proyektor. Perbesar semua huruf."];
  $("#gameFix").innerHTML=GF.map(function(f){return '<button class="chip" type="button" data-copytext="'+esc(f)+'">'+esc(f)+'</button>'}).join("")})();

/* ---------- Bab 10 ---------- */
(function(){var AB=[["Absen Pertanyaan","Peserta didik hadir dengan mengajukan satu pertanyaan tentang materi sebelumnya. Pertanyaan terbaik dibahas di awal pelajaran.","Melatih rasa ingin tahu"],["Absen Suasana Hati","Peserta didik memilih warna atau kata yang mewakili perasaannya. Guru mengetahui siapa yang perlu disapa lebih dahulu.","Kepedulian sosial-emosional"],["Absen Kata Kunci","Peserta didik menyebutkan satu kata dari pelajaran sebelumnya. Kata yang sama tidak boleh diulang.","Mengulang materi tanpa terasa"],["Tiket Keluar","Presensi di akhir pelajaran: satu hal yang dipelajari dan satu hal yang belum dipahami.","Bahan evaluasi guru"],["Tantangan Prompt","Untuk kelas atas: presensi dengan menulis satu prompt PIKAT, lalu kelas memilih yang paling jelas.","Literasi AI sejak dini"]];
  $("#absTrack").innerHTML=AB.map(function(a,i){return '<article class="card"><span class="num">'+(i+1)+'</span><h4>'+esc(a[0])+'</h4><p class="ui small">'+esc(a[1])+'</p><span class="tag" style="margin-top:auto;align-self:flex-start">'+esc(a[2])+'</span></article>'}).join("");
  $("#abM").innerHTML=AB.map(function(a){return "<option>"+esc(a[0])+"</option>"}).join("");
  function b(){var m=AB.filter(function(a){return a[0]===$("#abM").value})[0]||AB[0];$("#abOut").textContent="Bantu saya membuat sistem absensi kreatif model “"+m[0]+"” untuk "+$("#abK").value.trim()+".\nCara kerjanya: "+m[1]+"\n\nBuat dalam bentuk "+$("#abA").value+".\nSyarat:\n- Hanya meminta nama panggilan, bukan data pribadi lain.\n- Bisa dipakai dalam 5 menit di awal pelajaran.\n- Ada rekap sederhana untuk guru (siapa hadir, jawaban mereka).\n- Bahasa ramah untuk anak.\nSebelum membuat, tanyakan terlebih dahulu apabila ada yang kurang jelas."}
  ["#abM","#abK","#abA"].forEach(function(s){$(s).addEventListener("input",b);$(s).addEventListener("change",b)});b()})();

/* ---------- Bab 11 library ---------- */
var LIB=[
 ["Persiapan","Modul ajar 1 pertemuan","Kamu adalah guru [mapel] berpengalaman. Susun modul ajar 1 pertemuan untuk [kelas] tentang [topik], durasi [durasi]. Isi: tujuan pembelajaran, pertanyaan pemantik, kegiatan pembuka-inti-penutup dengan alokasi waktu, asesmen singkat, dan bahan yang mudah didapat di desa. Tampilkan dalam tabel per kegiatan."],
 ["Persiapan","Pertanyaan pemantik","Beri 5 pertanyaan pemantik yang membuat murid [kelas] penasaran tentang [topik]. Kaitkan dengan kehidupan sehari-hari di desa. Urutkan dari yang paling mudah."],
 ["Persiapan","Penjelasan dengan analogi","Jelaskan [konsep] kepada murid [kelas] dengan 3 analogi berbeda dari kehidupan desa. Setiap analogi maksimal 3 kalimat."],
 ["Persiapan","Rencana satu minggu","Buat rencana belajar 5 hari untuk tema [tema] di [kelas]. Tabel: hari, tujuan, kegiatan utama, bahan, cara menilai."],
 ["Asesmen","Soal berjenjang","Buat 9 soal tentang [topik] untuk [kelas]: 3 mudah, 3 sedang, 3 penalaran. Tandai tingkatnya. Sertakan kunci dan pembahasan singkat."],
 ["Asesmen","Soal cerita lokal","Buat 5 soal cerita [mapel] tentang [topik] dengan latar kegiatan di desa (pasar, sawah, kebun, kolam ikan). Angka harus masuk akal. Sertakan cara penyelesaian."],
 ["Asesmen","Rubrik proyek","Buat rubrik untuk proyek [nama proyek] kelas [kelas]. 4 kriteria × 4 tingkat dalam tabel, bahasa yang bisa dipahami murid."],
 ["Asesmen","Cek kunci jawaban","Periksa kunci jawaban di bawah ini. Kerjakan setiap soal sendiri, lalu tandai yang menurutmu salah beserta alasannya.\n\n[tempel soal dan kunci]"],
 ["Diferensiasi","Teks tiga tingkat baca","Tulis ulang teks berikut dalam 3 versi: untuk pembaca awal (kalimat sangat pendek), pembaca lancar, dan pembaca mahir. Pertahankan isi pentingnya.\n\n[tempel teks]"],
 ["Diferensiasi","Bantuan untuk murid yang tertinggal","Seorang murid [kelas] kesulitan memahami [topik]. Buat 5 langkah kecil untuk membantunya, mulai dari yang paling dasar, masing-masing dengan satu contoh konkret."],
 ["Diferensiasi","Tantangan untuk murid cepat","Buat 3 tantangan pengayaan tentang [topik] untuk murid [kelas] yang sudah cepat paham. Tantangan harus bisa dikerjakan mandiri dalam 15 menit."],
 ["Literasi","Cerita bergambar","Tulis cerita 300 kata untuk [kelas] tentang [nilai], latar desa [ciri desa], tokoh [nama]. Bagi 5 adegan dan beri deskripsi gambar untuk tiap adegan."],
 ["Literasi","Pertanyaan bacaan","Dari teks berikut, buat 6 pertanyaan: 2 mencari informasi, 2 memahami makna, 2 menilai/berpendapat. Sertakan contoh jawaban.\n\n[tempel teks]"],
 ["Literasi","Kosakata baru","Pilih 8 kata sulit dari teks berikut. Untuk tiap kata: arti sederhana, contoh kalimat tentang kehidupan desa, dan gambar yang bisa digambar di papan tulis.\n\n[tempel teks]"],
 ["Komunikasi","Pesan untuk wali murid","Tulis pesan WhatsApp untuk wali murid kelas [kelas] tentang [kegiatan/informasi]. Bahasa sopan, hangat, maksimal 80 kata, sebutkan tanggal [tanggal] dan yang perlu dibawa."],
 ["Komunikasi","Laporan perkembangan murid","Bantu saya menulis catatan perkembangan untuk Murid A (nama disamarkan). Poin pengamatan saya: [poin-poin]. Tulis 1 paragraf yang jujur, membangun, dan mudah dipahami orang tua."],
 ["Komunikasi","Sambutan singkat","Tulis sambutan 2 menit untuk [acara] di sekolah. Pembicara: [jabatan]. Nada hangat, sebut terima kasih untuk [pihak], akhiri dengan ajakan."],
 ["Administrasi","Surat undangan","Buat surat undangan resmi rapat [jenis rapat] untuk [penerima], hari [hari, tanggal], pukul [jam], di [tempat]. Format surat dinas sekolah, ringkas."],
 ["Administrasi","Notulen dari catatan","Rapikan catatan rapat berikut menjadi notulen: daftar keputusan, tindak lanjut (siapa, apa, kapan), dan hal yang belum selesai.\n\n[tempel catatan]"],
 ["Administrasi","Laporan kegiatan","Susun laporan kegiatan [nama kegiatan] dari poin berikut: [poin]. Bagian: latar belakang, pelaksanaan, hasil, kendala, rencana tindak lanjut. Maksimal 1 halaman."],
 ["Kegiatan","Ice breaking","Beri 5 permainan pembuka 5 menit untuk [kelas] yang tidak butuh alat, bisa di ruang kelas sempit, dan berkaitan dengan [topik]."],
 ["Kegiatan","Proyek lingkungan desa","Rancang proyek 2 minggu untuk [kelas] tentang [isu lingkungan desa]. Tahapan, produk akhir, pembagian kelompok, dan cara menilai."],
 ["Kegiatan","Game kuis HTML","Buatkan game kuis satu halaman HTML untuk HP: [jumlah] soal tentang [topik], [kelas], waktu per soal, skor, layar akhir. Warna cerah, tombol besar."],
 ["Warga","Caption jualan","Tulis 3 caption WhatsApp untuk menjual [produk] buatan rumah. Harga [harga], pesan antar [hari]. Maksimal 50 kata, akrab, tanpa klaim berlebihan."],
 ["Warga","Hitung harga jual","Bantu saya menghitung harga jual [produk]. Biaya bahan [rincian], tenaga [jam], kemasan [biaya]. Tunjukkan perhitungan modal per unit dan 3 pilihan harga dengan untungnya."],
 ["Warga","Resep dan takaran","Saya punya [bahan yang ada]. Beri 3 ide menu sederhana untuk [jumlah] orang, lengkap dengan takaran dan langkah singkat."],
 ["Desa","Pengumuman warga","Buat pengumuman [kegiatan] untuk warga RT/RW. Hari [hari], pukul [jam], tempat [tempat]. Maksimal 100 kata, bahasa mengajak, sebutkan yang perlu dibawa."],
 ["Desa","Ringkas peraturan","Ringkas dokumen berikut menjadi 7 poin yang mudah dipahami warga, tanpa istilah hukum yang rumit. Tandai poin yang perlu dicek ke dokumen aslinya.\n\n[tempel teks]"],
 ["Desa","Proposal kegiatan","Bantu menyusun kerangka proposal [kegiatan desa]: latar belakang, tujuan, sasaran, jadwal, anggaran (tabel), dan penutup. Gunakan data berikut: [data]."],
 ["Belajar AI","Ubah jadi prompt Inggris","Ubahlah permintaan saya di bawah menjadi prompt bahasa Inggris yang jelas (role, task, context, rules, format). Jika ada yang kurang, ajukan paling banyak 3 pertanyaan. Tuliskan prompt dalam satu blok, dan akhiri dengan: Write the final answer in Bahasa Indonesia.\n\nPermintaan saya: [tulis dalam bahasa Indonesia]"],
 ["Belajar AI","Kritik jawabanmu sendiri","Periksa jawabanmu di atas. Sebutkan 3 kelemahannya, lalu tulis versi yang lebih baik."],
 ["Belajar AI","Catatan serah terima","Percakapan ini sudah panjang. Susun catatan serah terima berisi tujuan, keputusan, bagian yang selesai, dan langkah berikutnya, maksimal 200 kata, agar saya dapat melanjutkan di percakapan baru."],
 ["Kantor agen","SOP satu divisi","Bantu saya menulis instruksi tetap (SOP) untuk agen [nama divisi] di kantor agen AI saya. Sertakan: peran, tugas utama, masukan yang diterima, langkah kerja, format keluaran, kepada siapa hasil diserahkan, dan batasan. Konteks: saya guru [kelas/mapel]."],
 ["Belajar AI","Minta sumber","Untuk setiap fakta di jawabanmu, sebutkan jenis sumber yang bisa saya pakai untuk mengeceknya. Tandai bagian yang paling mungkin keliru."]
];
(function(){var cats=["Semua"].concat(LIB.map(function(x){return x[0]}).filter(function(v,i,a){return a.indexOf(v)===i})),cur="Semua";
  $("#libF").innerHTML=cats.map(function(c){return '<button class="chip" type="button" data-lc="'+esc(c)+'" aria-pressed="'+(c===cur)+'">'+esc(c)+'</button>'}).join("");
  function d(){var q=$("#libQ").value.trim().toLowerCase(),list=LIB.filter(function(x){return (cur==="Semua"||x[0]===cur)&&(!q||(x[1]+" "+x[2]+" "+x[0]).toLowerCase().indexOf(q)>-1)});
    $("#lib").innerHTML=list.map(function(x){return '<article class="li"><span class="sub">'+esc(x[0])+'</span><h4>'+esc(x[1])+'</h4><pre class="prompt">'+ph(x[2])+'</pre><div class="row"><button class="btn o s" type="button" data-copy="">Salin</button></div></article>'}).join("")||'<p class="ui muted">Tidak ada prompt yang cocok. Coba kata lain.</p>';
    $("#libN").textContent=list.length+" dari "+LIB.length+" prompt"}
  $("#libF").addEventListener("click",function(e){var b=e.target.closest("[data-lc]");if(!b)return;cur=b.dataset.lc;$$("#libF .chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});d()});$("#libQ").addEventListener("input",d);d()})();

/* ---------- Cek pemahaman per bab ---------- */
var CEK={
 b1:[["AI teks menyusun jawaban dengan cara…",["Menyalin dari satu situs","Memperkirakan potongan kata berikutnya","Bertanya kepada operator"],1,"AI memperkirakan token berikutnya berdasarkan pola yang dipelajari."],["Tugas mana yang PALING layak dibantu AI?",["Menyusun draf soal latihan yang dapat diperiksa guru","Menentukan nilai rapor akhir","Menyimpan data alamat peserta didik"],0,"Tugas yang hasilnya dapat diperiksa dan tidak memuat data pribadi adalah yang paling layak."]],
 b2:[["Kapan sebaiknya menekan “Percakapan baru”?",["Setiap kali ingin memperbaiki jawaban","Ketika berganti ke topik yang berbeda","Tidak pernah"],1,"Perbaikan dilakukan di percakapan yang sama, topik baru di percakapan baru."],["Cara akses yang tidak memerlukan akun baru bagi pengguna Android adalah…",["Gemini dengan akun Google yang sudah ada","Membeli paket berbayar","Mengunduh aplikasi dari situs tidak resmi"],0,"Akun Google di ponsel Android sudah cukup untuk Gemini."]],
 b3:[["Unsur yang paling sering terlewat dalam prompt adalah…",["Peran","Konteks","Tampilan"],1,"Konteks menjawab untuk siapa, di mana, dan dalam kondisi apa."],["Jawaban AI belum sesuai. Langkah yang tepat adalah…",["Menghapus akun","Mengirim kalimat perbaikan di percakapan yang sama","Mengulang prompt yang sama di percakapan baru"],1,"Kalimat perbaikan menghemat waktu dan kuota."]],
 b4:[["Prompt bahasa Inggris paling bermanfaat untuk…",["Alat pembuat gambar dan video","Mengobrol santai","Semua jenis tugas tanpa kecuali"],0,"Untuk percakapan dan soal, bahasa Indonesia sudah memadai."],["Agar jawaban tetap berbahasa Indonesia, kita…",["Menambahkan kalimat penutup Write the final answer in Bahasa Indonesia","Menulis prompt dua kali","Mengganti bahasa perangkat"],0,"Kalimat penutup memastikan keluaran dalam bahasa Indonesia."]],
 b5:[["Ingin menanyakan isi buku PDF sendiri dengan rujukan halaman. Alat yang tepat adalah…",["Pembuat gambar","AI pembaca dokumen seperti NotebookLM","Aplikasi kalkulator"],1,"AI pembaca dokumen menjawab berdasarkan berkas dan menyebut halamannya."],["Google Forms paling tepat digunakan untuk…",["Menampung jawaban kuis dan skor","Membuat video","Menerjemahkan prompt"],0,"AI menyusun soal, Forms menampung jawaban dan skor."]],
 b6:[["Sebelum meminta AI menyusun deskripsi rapor, kita perlu…",["Menyamarkan nama peserta didik","Menambahkan NIK agar akurat","Mengunggah foto kelas"],0,"Gunakan Peserta A, B, C, lalu pasang kembali nama setelahnya."],["Prinsip “Transparan” berarti…",["Menyampaikan bahwa bahan disusun dengan bantuan AI","Membagikan kata sandi akun","Menampilkan seluruh percakapan kepada peserta didik"],0,"Keterbukaan membangun kepercayaan dan memberi teladan."]],
 b7:[["Mengapa percakapan yang sangat panjang menghabiskan kuota lebih cepat?",["Riwayat percakapan dibaca ulang setiap kali pesan dikirim","AI menjadi lelah","Ponsel menjadi lambat"],0,"Seluruh konteks diproses kembali pada setiap pesan."],["Pekerjaan yang paling tepat dikerjakan dengan model ringan adalah…",["Merapikan ejaan surat undangan","Menganalisis dokumen kurikulum 300 halaman","Menulis kode permainan tiga level"],0,"Model ringan cukup untuk pekerjaan sederhana dan menghemat kuota."],["Sebelum memutuskan berlangganan, langkah yang dianjurkan adalah…",["Langsung memilih paket termahal","Menggunakan versi gratis dua minggu dan mencatat kapan batas tercapai","Membuat banyak akun gratis"],1,"Data pemakaian sendiri menjadi dasar keputusan yang tepat."]],
 b8:[["Langkah wajib sebelum bahan AI dibagikan kepada peserta didik adalah…",["Memeriksa dengan daftar periksa mutu","Mencetak sebanyak mungkin","Menghapus kunci jawaban"],0,"Daftar periksa memastikan fakta, bahasa, dan kesesuaian."],["Contoh bantuan AI pada tahap penilaian adalah…",["Rubrik dan umpan balik tanpa nama peserta didik","Menentukan kelulusan","Menyimpan nilai dengan NIK"],0,"Keputusan penilaian tetap di tangan pendidik."]],
 b9:[["Dalam padanan firma hukum, Koordinator setara dengan…",["Partner pengelola","Petugas arsip","Klien"],0,"Koordinator menerima permintaan, menyusun rencana, dan membagi tugas."],["Mengapa setiap agen memerlukan SOP tertulis?",["Agar perilakunya konsisten tanpa harus diingatkan ulang","Agar kuota bertambah","Agar dapat mengirim surel tanpa izin"],0,"SOP adalah instruksi tetap yang membuat hasil konsisten."],["Agen Administrasi menyiapkan pesan untuk orang tua. Seharusnya…",["Langsung mengirimnya","Menunggu persetujuan pendidik","Menghapusnya"],1,"Semua kiriman keluar memerlukan persetujuan manusia."]],
 b10:[["Permainan tidak tampil setelah dibuat. Kalimat perbaikan yang tepat adalah…",["Tampilkan ulang sebagai satu berkas HTML lengkap","Hapus semua soal","Ganti bahasa ke Inggris"],0,"Meminta satu berkas HTML lengkap biasanya menyelesaikan masalah tampilan."]]
};
(function(){$$("[data-cek]").forEach(function(root){var Q=CEK[root.dataset.cek];if(!Q)return;var ok={};
  root.innerHTML=Q.map(function(q,qi){return '<div class="ck-q" data-q="'+qi+'"><p>'+(qi+1)+'. '+esc(q[0])+'</p><div class="ck-o">'+q[1].map(function(o,oi){return '<button type="button" data-o="'+oi+'">'+esc(o)+'</button>'}).join("")+'</div><p class="ck-x" hidden></p></div>'}).join("")+'<span class="ck-s" aria-live="polite"></span>';
  root.addEventListener("click",function(e){var b=e.target.closest("[data-o]");if(!b)return;var box=b.closest(".ck-q"),qi=+box.dataset.q,q=Q[qi],g=+b.dataset.o===q[2];
    $$("button",box).forEach(function(x){x.classList.remove("ok","no")});b.classList.add(g?"ok":"no");var x=$(".ck-x",box);x.hidden=false;x.textContent=(g?"Benar. ":"Belum tepat. ")+q[3];if(g)ok[qi]=1;
    var n=Object.keys(ok).length;$(".ck-s",root).textContent=n===Q.length?"Seluruh soal terjawab benar. Silakan lanjut ke bab berikutnya.":n+" dari "+Q.length+" benar"})})})();

/* ---------- Bab 7: alat hitung token ---------- */
(function(){var inp=$("#tokIn");if(!inp)return;
  function u(){var t=inp.value,w=(t.match(/\S+/g)||[]).length,tk=Math.max(0,Math.round(t.replace(/\s+/g," ").length/4));
    $("#tkW").textContent=w;$("#tkT").textContent=tk;$("#tkX").textContent=(tk*10).toLocaleString("id-ID");
    var parts=[],buf="",cnt=0;t.split(/(\s+)/).forEach(function(piece){if(/^\s+$/.test(piece)){buf+=piece;return}var i=0;while(i<piece.length){var n=piece.length-i<=5?piece.length-i:3+(cnt%3);parts.push(buf+piece.substr(i,n));buf="";i+=n;cnt++}});
    $("#tkV").innerHTML=parts.slice(0,160).map(function(p){return "<span>"+esc(p)+"</span>"}).join("")+(parts.length>160?" …":"")}
  inp.addEventListener("input",u);u();
  var r=$("#rencanaHemat");if(r){r.value=store.get("rencana","");r.addEventListener("input",function(){store.set("rencana",r.value)})}})();

/* ---------- Penutup ---------- */
(function(){function d(){var v=$("#janji").value.trim(),k=store.get("kartu",null),nm=k&&k.nama||"Saya";store.set("janji",v);
  $("#janjiOut").innerHTML='<div class="kartu"><div class="stamp">RENCANA<br>AKSI</div><span class="sub">Kelas Melek AI · Modul 1</span><span class="kn">'+esc(nm)+'</span><div class="kl">'+(v?esc(v):'<span class="muted">Tuliskan rencana di atas.</span>')+'</div></div><pre class="prompt" id="janjiTxt" hidden></pre>';$("#janjiTxt").textContent="RENCANA TINDAK LANJUT · "+nm+": "+(v||"…")}
  $("#janji").value=store.get("janji","");$("#janji").addEventListener("input",d);d()})();

/* =================================================================
   SIMULASI APLIKASI (kursor bergerak)
   ================================================================= */
function chatScr(key,name,emptyTxt,extra){return '<div class="scr" data-scr="'+key+'"><div class="apptop"><span class="nm"><i></i>'+esc(name)+'</span>'+(extra||'<span class="ubtn" data-el="new">+ Percakapan baru</span>')+'</div><div class="msgs" data-el="msgs"><div class="empty" data-el="empty">'+esc(emptyTxt||"Apa yang bisa saya bantu hari ini?")+'</div></div><div class="chips-ui" data-el="chips" hidden></div><div data-el="att" hidden style="padding:0 12px 8px"></div><div class="comp"><span class="uic" data-el="attach">+</span><div class="inp" data-el="input"><span class="ph">Tulis pesan…</span></div><span class="uic send" data-el="send">↑</span></div></div>'}
var CUR='<svg class="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 L4 19 L8.6 14.6 L11.6 21.4 L14.4 20.2 L11.4 13.5 L18 13.5 Z" fill="#fff" stroke="#1C1B18" stroke-width="1.6" stroke-linejoin="round"/></svg>';
var IMG1='<svg viewBox="0 0 320 240"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC8E8"/><stop offset="1" stop-color="#F6E3B4"/></linearGradient></defs><rect width="320" height="240" fill="url(#sky)"/><circle cx="250" cy="58" r="24" fill="#F7C548"/><path d="M0 130 L70 60 L130 120 L190 50 L320 140 L320 240 L0 240Z" fill="#6E8C6A"/><path d="M0 150 Q160 120 320 150 L320 240 L0 240Z" fill="#8DB35E"/><path d="M0 175 Q160 150 320 175" stroke="#C9DE8E" stroke-width="5" fill="none"/><path d="M0 200 Q160 178 320 200" stroke="#C9DE8E" stroke-width="5" fill="none"/><g><circle cx="120" cy="168" r="9" fill="#5B3A29"/><rect x="112" y="177" width="16" height="22" rx="5" fill="#D0563E"/><path d="M106 172 L134 172 L120 160Z" fill="#E8C870"/></g><g><circle cx="168" cy="172" r="8" fill="#5B3A29"/><rect x="161" y="180" width="14" height="20" rx="5" fill="#3F6FB0"/><path d="M155 176 L181 176 L168 165Z" fill="#E8C870"/></g>%%KERBAU%%</svg>';
var KERBAU='<g><ellipse cx="258" cy="190" rx="30" ry="15" fill="#4A4744"/><circle cx="231" cy="183" r="10" fill="#4A4744"/><path d="M222 176 q-8 -6 -4 -12 M238 176 q8 -6 4 -12" stroke="#E9E1CF" stroke-width="3" fill="none"/><rect x="240" y="200" width="5" height="12" fill="#4A4744"/><rect x="270" y="200" width="5" height="12" fill="#4A4744"/></g>';
async function GM(A,who,col,html){var m=document.createElement("div");m.className="m a gm";m.innerHTML='<span class="who" style="display:flex;align-items:center;gap:6px;color:'+col+'"><i style="width:18px;height:18px;border-radius:50%;background:'+col+';display:inline-block"></i>'+who+'</span><span class="think" style="color:#8A8578">sedang mengetik…</span>';var ms=A.el("msgs");ms.appendChild(m);ms.scrollTop=ms.scrollHeight;await A.wait(800);m.querySelector(".think").remove();var b=document.createElement("div");b.className="gmb";b.innerHTML=html;m.appendChild(b);ms.scrollTop=ms.scrollHeight;await A.wait(900)}
var DEMOS={
 first:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI"),steps:[
  ["Tekan “Percakapan baru” untuk memulai dari awal.",async function(A){await A.click("new")}],
  ["Tekan kotak pesan, lalu ketik pertanyaan.",async function(A){await A.type("Jelaskan apa itu fotosintesis untuk anak kelas 4 SD. Pakai contoh sawah.")}],
  ["Tekan tombol kirim.",async function(A){await A.send()}],
  ["Baca jawaban hingga selesai.",async function(A){await A.ai([{p:"Fotosintesis adalah cara tumbuhan membuat makanannya sendiri."},{p:"Bayangkan padi di sawah. Daunnya menangkap sinar matahari, akarnya menyerap air dari tanah yang basah, dan daunnya menghirup udara."},{p:"Dari ketiganya, padi membuat gula sebagai makanan, lalu melepaskan oksigen yang kita hirup. Jadi sawah yang hijau itu seperti dapur raksasa!"}])}],
  ["Lanjutkan di percakapan yang sama.",async function(A){await A.type("Buatkan 3 pertanyaan untuk mengecek pemahaman murid.");await A.send();await A.ai([{ol:["Apa saja tiga hal yang dibutuhkan padi untuk membuat makanannya?","Mengapa padi di tempat gelap tumbuh kurang subur?","Gas apa yang dilepaskan tumbuhan dan berguna untuk kita?"]}])}]]},
 pikat:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI"),steps:[
  ["Mulai percakapan baru.",async function(A){await A.click("new")}],
  ["Tulis prompt dengan lima unsur PIKAT.",async function(A){await A.type("Kamu guru SD yang pandai memakai contoh kehidupan desa. Buatkan 3 soal pilihan ganda tentang siklus air untuk kelas 4; sebagian murid belum lancar membaca. Kalimat maks. 15 kata. Tampilkan tabel: no, soal, kunci.",1)}],
  ["Kirim, lalu tunggu tabelnya.",async function(A){await A.send();await A.ai([{table:[["No","Soal","Kunci"],["1","Air sawah berkurang saat siang terik. Air berubah menjadi…","Uap air"],["2","Uap air naik lalu berkumpul menjadi…","Awan"],["3","Awan yang berat akan turun sebagai…","Hujan"]]}]);await A.chips(["Ganti soal 2 dengan contoh di pasar","Tambahkan pembahasan"])}],
  ["Belum sesuai? Tekan atau ketik kalimat perbaikan.",async function(A){await A.click("chip0");await A.fill("Ganti soal 2 dengan contoh kegiatan di pasar desa.");await A.send()}],
  ["AI memperbaiki tanpa mengulang dari awal.",async function(A){await A.ai([{p:"Soal 2 sudah diganti:"},{table:[["No","Soal","Kunci"],["2","Ibu menjemur ikan asin di pasar. Air di ikan hilang karena berubah menjadi…","Uap air"]]},{p:"Soal 1 dan 3 tetap sama."}])}]]},
 twophase:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI"),steps:[
  ["Tulis kebutuhan dalam bahasa Indonesia, lalu minta diubah menjadi prompt bahasa Inggris.",async function(A){await A.type("Ubahlah permintaan saya menjadi prompt bahasa Inggris yang lengkap. Jika ada yang kurang, tanyakan terlebih dahulu. Permintaan saya: saya guru Matematika kelas 5 SD, ingin menyusun modul ajar pecahan senilai, 2 x 35 menit.",1);await A.send()}],
  ["AI bertanya terlebih dahulu agar prompt lengkap.",async function(A){await A.ai([{p:"Baik, saya perlu dua informasi terlebih dahulu:"},{ol:["Berapa murid, dan bagaimana kemampuan mereka?","Di kelas ada sarana apa saja?"]}])}],
  ["Jawab secara singkat dalam bahasa Indonesia.",async function(A){await A.type("28 murid, separuh masih bingung pembagian. Ada papan tulis dan kertas lipat, tidak ada proyektor.");await A.send()}],
  ["AI menulis prompt bahasa Inggris. Tekan Salin.",async function(A){await A.ai([{p:"Berikut prompt-nya:"},{code:"You are a patient elementary math teacher. Create a lesson plan on equivalent fractions for 5th grade (28 students, half still struggle with division), 2 x 35 minutes, rural Indonesian village context. Use paper folding and group work, no projector. Format: table with activity, time, steps. Write the final answer in Bahasa Indonesia."}]);await A.click("copy");A.note("Tersalin")}],
  ["Buka percakapan baru, tempel, lalu kirim.",async function(A){await A.click("new");A.el("msgs").innerHTML="";await A.fill("You are a patient elementary math teacher. Create a lesson plan on equivalent fractions for 5th grade… Write the final answer in Bahasa Indonesia.");await A.send()}],
  ["Jawaban rinci dan tetap dalam bahasa Indonesia.",async function(A){await A.ai([{table:[["Kegiatan","Waktu","Langkah"],["Pembuka","10 mnt","Cerita membagi kue bolu untuk 2 dan 4 orang"],["Inti 1","25 mnt","Melipat kertas: 1/2 sama dengan 2/4"],["Inti 2","25 mnt","Kelompok mencari 3 pasangan pecahan senilai"],["Penutup","10 mnt","Tiket keluar: tulis 1 pecahan senilai 1/3"]]}])}]]},
 doc:{tabs:["Pembaca dokumen"],html:chatScr("a","Pembaca dokumen","Unggah berkas, lalu tanyakan isinya."),steps:[
  ["Tekan tombol tambah untuk melampirkan berkas.",async function(A){await A.click("attach");A.attach("Buku-IPAS-Kelas5.pdf","164 halaman")}],
  ["Ajukan pertanyaan tentang isi buku.",async function(A){await A.type("Buat 4 pertanyaan pemahaman dari bab ekosistem, sertakan halaman rujukannya.");await A.send()}],
  ["Jawaban merujuk ke halaman buku. Periksa rujukannya.",async function(A){await A.ai([{p:"Berikut pertanyaan dari bab Ekosistem:"},{ol:['Apa yang dimaksud dengan rantai makanan? <span class="cite">hlm. 48</span>','Sebutkan contoh produsen di lingkungan sawah. <span class="cite">hlm. 50</span>','Apa yang terjadi jika jumlah ular di sawah berkurang? <span class="cite">hlm. 53</span>','Mengapa pengurai penting bagi tanah? <span class="cite">hlm. 55</span>'],html:true}])}]]},
 image:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI · gambar","Ceritakan gambar yang diinginkan."),steps:[
  ["Deskripsikan gambar yang diinginkan: siapa, di mana, dan gayanya.",async function(A){await A.type("Buat ilustrasi gaya buku cerita anak: dua anak menanam padi di sawah saat pagi, gunung di belakang, warna cerah.");await A.send()}],
  ["Tunggu beberapa detik sampai gambar selesai.",async function(A){await A.ai([{img:IMG1.replace("%%KERBAU%%","")}])}],
  ["Minta perubahan kecil di percakapan yang sama.",async function(A){await A.type("Tambahkan seekor kerbau di pinggir sawah.");await A.send();await A.ai([{p:"Ini versi dengan kerbau:"},{img:IMG1.replace("%%KERBAU%%",KERBAU)}])}]]},
 slides:{tabs:["Pembuat presentasi"],html:chatScr("a","Pembuat presentasi","Tulis topik presentasinya."),steps:[
  ["Tulis topik, jumlah slide, dan sasaran audiens.",async function(A){await A.type("Buat presentasi 5 slide: Cara Menghemat Air di Rumah, untuk sosialisasi warga desa. Bahasa sederhana.");await A.send()}],
  ["Slide dibuat satu per satu.",async function(A){await A.ai([{p:"Berikut presentasinya:"},{slides:[["Hemat Air, Desa Lestari","Sosialisasi warga","#C8694A"],["Kenapa air harus dihemat?","3 alasan","#B3CABF"],["Di kamar mandi","Tutup keran saat menyikat gigi","#D5A445"],["Di dapur dan kebun","Air cucian beras untuk tanaman","#748F66"],["Mulai hari ini","Satu langkah kecil per keluarga","#6488BC"]]}])}],
  ["Periksa isi sebelum digunakan.",async function(A){await A.ai([{p:"Saran: ganti foto contoh dengan foto desa sendiri, dan verifikasi angka pemakaian air sebelum ditampilkan."}])}]]},
 agent:{tabs:["Kantor Agen AI"],html:chatScr("a","Kantor Agen AI · Kelas 5","",'<span class="ubtn">6 divisi</span>'),steps:[
  ["Sampaikan permintaan kepada Koordinator, seperti klien kepada firma.",async function(A){var e=A.el("empty");if(e)e.remove();await A.type("Siapkan paket pembelajaran pecahan senilai untuk kelas 5: ringkasan materi satu halaman, 10 soal berjenjang, dan 6 slide.",1);await A.send()}],
  ["Koordinator menyusun rencana kerja dan membagi tugas.",async function(A){await GM(A,"Koordinator","#3D3A33",'Rencana kerja:<br>1. Riset: rangkum materi dari buku teks kelas 5<br>2. Penulis: ringkasan dan 10 soal<br>3. Desain: 6 slide sesuai kartu gaya<br>4. Kendali mutu: periksa sebelum diserahkan')}],
  ["Divisi Riset mengumpulkan bahan beserta rujukannya.",async function(A){await GM(A,"Riset","#6488BC","Bahan terkumpul dari Buku Matematika Kelas 5 (bab pecahan). Konsep kunci: pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama.")}],
  ["Divisi Penulis dan Desain bekerja berdasarkan bahan tersebut.",async function(A){await GM(A,"Penulis","#748F66",'Ringkasan selesai. 10 soal: 3 mudah, 4 sedang, 3 penalaran.');await GM(A,"Desain","#B7657E",'6 slide selesai dengan palet kuning jagung dan hijau daun.')}],
  ["Kendali mutu menemukan kesalahan dan mengembalikannya.",async function(A){await GM(A,"Kendali mutu","#A9502F",'<b>Dikembalikan ke Penulis:</b> soal nomor 7 memiliki dua pilihan yang benar, karena 6/10 dan 9/15 sama-sama senilai dengan 3/5. Soal perlu direvisi agar hanya ada satu jawaban benar.')}],
  ["Setelah revisi, Administrasi mengarsipkan dan meminta izin.",async function(A){await GM(A,"Administrasi","#A98466",'Berkas disimpan sebagai <b>2026-12_Kls5_MTK_Pecahan-Senilai_v02</b>. Draf pesan untuk grup wali kelas sudah siap. <b>Belum dikirim</b>, menunggu persetujuan Ibu.')}],
  ["Pendidik membaca hasil akhir, lalu memutuskan.",async function(A){await A.type("Terima kasih. Pesan untuk grup jangan dikirim dulu, saya periksa besok pagi.");await A.send();await GM(A,"Koordinator","#3D3A33","Baik, Bu. Paket selesai dan sudah lolos kendali mutu. Pengiriman ditunda sampai ada persetujuan.")}]]},
 game:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI")+'<div class="pv" data-el="pv"><div class="pvbar"><span>Pratinjau · Kuis Bagian Tumbuhan</span><span class="ubtn" data-el="share">Bagikan</span></div><div class="pvbody"><div class="gq"><div style="display:flex;justify-content:space-between;font-size:12px"><span>Soal 1/5</span><span data-el="gs">Skor 0</span></div><div class="bar"><i></i></div><b>Bagian tumbuhan yang menyerap air dari tanah adalah…</b><span class="o" data-el="o1">Daun</span><span class="o" data-el="o2">Akar</span><span class="o" data-el="o3">Bunga</span></div></div></div>',steps:[
  ["Tempelkan resep permainan dan sebutkan topiknya.",async function(A){await A.type("Buatkan permainan kuis satu halaman HTML untuk ponsel: 5 soal tentang bagian tumbuhan, kelas 4, waktu 10 detik per soal, skor, tombol besar.",1);await A.send()}],
  ["AI menulis kode permainan. Kode tidak perlu dipahami.",async function(A){await A.ai([{p:"Berikut permainan kuisnya:"},{code:"<!doctype html>\n<title>Kuis Bagian Tumbuhan</title>\n<style> button{font-size:20px} … </style>\n<script> const soal = [ … ] <\/script>"}])}],
  ["Hasil tampil di panel pratinjau.",async function(A){A.el("pv").classList.add("on");await A.wait(800)}],
  ["Uji coba dengan memainkannya.",async function(A){await A.click("o2");A.el("o2").classList.add("ok");A.el("gs").textContent="Skor 100";await A.wait(700)}],
  ["Bagikan tautannya kepada peserta didik.",async function(A){await A.click("share");A.note("Tautan disalin")}]]},
 absen:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI")+'<div class="pv" data-el="pv"><div class="pvbar"><span>Pratinjau · Absensi Suasana Hati Kelas 6</span><span>07.12</span></div><div class="pvbody"><b style="font-size:16px">Selamat pagi! Bagaimana perasaanmu hari ini?</b><label style="font-size:12.5px;font-weight:700;color:#55524A">Nama panggilan<div class="fld" data-el="an"></div></label><div class="moods"><span data-el="m1">Semangat</span><span data-el="m2">Biasa saja</span><span data-el="m3">Mengantuk</span><span data-el="m4">Sedih</span></div><span class="ubtn pr" data-el="ah" style="align-self:flex-start">Hadir</span><div data-el="aok"></div></div></div>',steps:[
  ["Minta AI membuat halaman absensi suasana hati.",async function(A){await A.type("Buat halaman absensi suasana hati untuk kelas 6: nama panggilan, pilihan perasaan, tombol Hadir, dan rekap untuk guru.");await A.send();await A.ai([{p:"Halaman absensi sudah selesai. Silakan uji coba di panel pratinjau."}]);A.el("pv").classList.add("on");await A.wait(600)}],
  ["Peserta didik menulis nama panggilan.",async function(A){await A.type("Rani","an")}],
  ["Peserta didik memilih perasaannya hari ini.",async function(A){await A.click("m1");A.el("m1").classList.add("sel")}],
  ["Tekan Hadir. Rekap tercatat untuk guru.",async function(A){await A.click("ah");A.el("aok").innerHTML='<div class="okbox">Rani hadir · Semangat · 07.12</div><div style="font-size:12px;color:#55524A;margin-top:6px">Rekap hari ini: 18 hadir · 12 Semangat · 4 Biasa saja · 2 Mengantuk</div>'}]]}
};

function Demo(fig){
  var key=fig.dataset.demo,D=DEMOS[key],stage=$(".stage",fig),tabs=$(".tabs",fig),cap=fig.nextElementSibling,steps=$(".steps",cap),run=0,played=false;
  steps.innerHTML=D.steps.map(function(s){return "<li>"+esc(s[0])+"</li>"}).join("");
  function reset(){stage.innerHTML=D.html+CUR;tabs.innerHTML=D.tabs.map(function(t,i){return '<span class="wtab'+(i===0?' on':'')+'" data-tab="'+i+'">'+esc(t)+'</span>'}).join("");
    $$(".scr",stage).forEach(function(s,i){s.hidden=i!==0&&!(key==="twophase"&&false)});
    $$("li",steps).forEach(function(l){l.className=""});cur={x:stage.clientWidth*0.7,y:stage.clientHeight*0.55};mv(cur.x,cur.y,true)}
  var cur={x:0,y:0};
  function mv(x,y,instant){var c=$(".cursor",stage);if(!c)return;if(instant){c.style.transition="none";c.style.transform="translate("+x+"px,"+y+"px)";c.offsetWidth;c.style.transition=""}else c.style.transform="translate("+x+"px,"+y+"px)";cur={x:x,y:y}}
  function scr(){return $$(".scr",stage).filter(function(s){return !s.hidden})[0]}
  function el(n){var s=scr(),e=s&&s.querySelector('[data-el="'+n+'"]');return e||stage.querySelector('[data-el="'+n+'"]')}
  function A(tok){
    var sp=RM?0:1;
    function chk(){if(tok!==run)throw "stop"}
    function wait(ms){return new Promise(function(r){setTimeout(r,ms*sp)}).then(chk)}
    async function move(n){var e=typeof n==="string"?el(n):n;if(!e)return;var r=e.getBoundingClientRect(),s=stage.getBoundingClientRect();mv(r.left-s.left+Math.min(r.width*0.55,r.width-6),r.top-s.top+r.height*0.6);await wait(820)}
    async function click(n){await move(n);var e=typeof n==="string"?el(n):n;var rp=document.createElement("span");rp.className="ripple";rp.style.left=cur.x+"px";rp.style.top=cur.y+"px";stage.appendChild(rp);setTimeout(function(){rp.remove()},520);if(e){e.classList.add("press");setTimeout(function(){e.classList.remove("press")},170)}await wait(320)}
    async function type(text,fast,target){var tgt=typeof fast==="string"?fast:target;var inp=el(tgt||"input");await click(inp);inp.classList.add("focus");inp.textContent="";var d=Math.max(8,Math.min(38,(fast===1?1500:2300)/text.length));
      for(var i=0;i<text.length;i++){inp.textContent+=text[i];if(i%3===0){inp.scrollTop=inp.scrollHeight;await wait(d*3)}}inp.scrollTop=inp.scrollHeight;await wait(250)}
    async function fill(text,target){var inp=el(target||"input");await click(inp);inp.classList.add("focus");inp.textContent=text;inp.scrollTop=inp.scrollHeight;await wait(500)}
    function msgs(){return el("msgs")}
    function bottom(){var m=msgs();if(m)m.scrollTop=m.scrollHeight}
    async function send(){var inp=el("input");await click("send");var t=inp.textContent;inp.innerHTML='<span class="ph">Tulis pesan…</span>';inp.classList.remove("focus");var em=el("empty");if(em)em.remove();
      var at=el("att");var b=document.createElement("div");b.className="m u";b.textContent=t;
      if(at&&!at.hidden){var w=document.createElement("div");w.style.cssText="align-self:flex-end;display:flex;flex-direction:column;gap:6px;align-items:flex-end;max-width:88%";w.innerHTML=at.innerHTML;b.style.maxWidth="100%";w.appendChild(b);msgs().appendChild(w);at.hidden=true}else msgs().appendChild(b);
      var ch=el("chips");if(ch)ch.hidden=true;bottom();await wait(450)}
    async function ai(blocks){var m=document.createElement("div");m.className="m a";m.innerHTML='<span class="who">AI</span><span class="think" style="color:#8A8578">sedang menulis…</span>';msgs().appendChild(m);bottom();await wait(900);m.querySelector(".think").remove();
      for(var bi=0;bi<blocks.length;bi++){var b=blocks[bi];
        if(b.p){var p=document.createElement("p");m.appendChild(p);var w=b.p.split(" ");for(var i=0;i<w.length;i++){p.textContent+=(i?" ":"")+w[i];if(i%2===0){bottom();await wait(45)}}}
        else if(b.table){var t=document.createElement("table");t.innerHTML=b.table.map(function(r,ri){return "<tr"+(ri?' class="hid"':"")+">"+r.map(function(c){return ri?"<td>"+esc(c)+"</td>":"<th>"+esc(c)+"</th>"}).join("")+"</tr>"}).join("");m.appendChild(t);var rs=$$("tr.hid",t);for(var j=0;j<rs.length;j++){bottom();await wait(380);rs[j].classList.remove("hid")}}
        else if(b.ol){var o=document.createElement("ol");m.appendChild(o);for(var k=0;k<b.ol.length;k++){var li=document.createElement("li");if(b.html)li.innerHTML=b.ol[k];else li.textContent=b.ol[k];o.appendChild(li);bottom();await wait(420)}}
        else if(b.code){var c=document.createElement("div");c.style.cssText="background:#F3EFE6;border-radius:10px;padding:10px;font-family:var(--f-mono);font-size:11.5px;white-space:pre-wrap;color:#476638;position:relative";c.textContent=b.code;var cb=document.createElement("span");cb.className="ubtn";cb.dataset.el="copy";cb.textContent="Salin";cb.style.cssText="position:absolute;right:6px;top:6px;font-size:11px;padding:2px 8px";c.appendChild(cb);m.appendChild(c);await wait(500)}
        else if(b.img){var g=document.createElement("div");g.className="img-gen blur";g.innerHTML=b.img;m.appendChild(g);bottom();await wait(300);g.classList.remove("blur");await wait(1600)}
        else if(b.slides){var sg=document.createElement("div");sg.className="slides";sg.innerHTML=b.slides.map(function(s){return '<div class="sl hid" style="background:'+s[2]+'">'+esc(s[0])+'<small>'+esc(s[1])+'</small></div>'}).join("");m.appendChild(sg);var ss=$$(".sl",sg);for(var q=0;q<ss.length;q++){bottom();await wait(420);ss[q].classList.remove("hid")}}
        bottom();await wait(250)}
      bottom();await wait(400)}
    async function chips(arr){var ch=el("chips");ch.innerHTML=arr.map(function(c,i){return '<span data-el="chip'+i+'">'+esc(c)+'</span>'}).join("");ch.hidden=false;await wait(500)}
    function attach(name,meta){var at=el("att");at.innerHTML='<span class="attach"><i></i><span><b>'+esc(name)+'</b><br><span style="color:#8A8578">'+esc(meta)+'</span></span></span>';at.hidden=false}
    function note(t){var n=document.createElement("div");n.textContent=t;n.style.cssText="position:absolute;left:50%;bottom:76px;transform:translateX(-50%);background:#1F1F1F;color:#fff;font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:999px;z-index:21";stage.appendChild(n);setTimeout(function(){n.remove()},1400)}
    function screen(k){$$(".scr",stage).forEach(function(s){s.hidden=s.dataset.scr!==k})}
    async function tab(i){var t=$$(".wtab",tabs)[i];var r=t.getBoundingClientRect(),s=stage.getBoundingClientRect();mv(r.left-s.left+r.width/2,Math.max(4,r.top-s.top+r.height/2));await wait(820);$$(".wtab",tabs).forEach(function(x,j){x.classList.toggle("on",j===i)});$$(".scr",stage).forEach(function(s,j){s.hidden=j!==i});await wait(300)}
    return {wait:wait,click:click,type:type,fill:fill,send:send,ai:ai,chips:chips,attach:attach,note:note,screen:screen,tab:tab,el:el};
  }
  async function play(){run++;var tok=run;reset();var api=A(tok),lis=$$("li",steps);
    try{for(var i=0;i<D.steps.length;i++){lis.forEach(function(l,j){l.className=j<i?"dn":(j===i?"cur":"")});await D.steps[i][1](api);await api.wait(500)}lis.forEach(function(l){l.className="dn"})}catch(e){if(e!=="stop")console.error(e)}}
  $("[data-play]",cap).addEventListener("click",function(){played=true;play()});
  reset();
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!played){played=true;play();io.disconnect()}})},{threshold:.45});io.observe(fig)}
}
$$(".demo").forEach(Demo);

/* anatomy figure */
(function(){var host=$("#anatomy");host.innerHTML='<div class="win"><div class="wbar"><span class="d3"><i></i><i></i><i></i></span><div class="tabs"><span class="wtab on">Aplikasi AI</span></div></div><div class="stage" style="height:24rem">'+chatScr("a","Aplikasi AI")+'</div></div>';
  var m=$('[data-el="msgs"]',host);m.innerHTML='<div class="m u">Apa itu pecahan senilai?</div><div class="m a"><span class="who">AI</span><p>Pecahan senilai adalah pecahan yang nilainya sama walau angkanya berbeda, misalnya 1/2 dan 2/4.</p></div>';
  function pins(){$$(".pin",host).forEach(function(p){p.remove()});var hb=host.getBoundingClientRect();
    [['[data-el="new"]',1],['.m.u',2],['.m.a p',3],['[data-el="attach"]',4],['[data-el="input"]',5]].forEach(function(a){var e=$(a[0],host);if(!e)return;var r=e.getBoundingClientRect(),p=document.createElement("span");p.className="pin";p.textContent=a[1];p.style.left=(r.left-hb.left+(a[1]===5?r.width/2:-6))+"px";p.style.top=(r.top-hb.top-14)+"px";host.appendChild(p)})}
  pins();window.addEventListener("resize",pins);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pins)})();

/* boot */
$$("[data-sorter]").forEach(initSorter);
$$("[data-quiz]").forEach(initQuiz);
$$(".deck").forEach(initDeck);
})();

