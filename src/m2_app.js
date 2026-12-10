(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var store={get:function(k,d){try{var v=localStorage.getItem("studioguru:"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem("studioguru:"+k,JSON.stringify(v))}catch(e){}}};
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var tT;function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tT);tT=setTimeout(function(){t.classList.remove("on")},1900)}
function pressGroup(btns,i){btns.forEach(function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false")})}

/* ---------- top bar ---------- */
var navs=$$("[data-nav]");
$("#tocList").innerHTML=navs.map(function(s){var lab=s.dataset.nav,m=lab.match(/^(\d+) · (.*)$/);return '<a href="#'+s.id+'" data-t="'+s.id+'"><span class="n">'+(m?m[1]:"·")+'</span><span>'+esc(m?m[2]:lab)+'</span><span class="t"></span></a>'}).join("");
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
  $("#where").textContent=cur.id==="sampul"?"Modul lanjutan · Kelas Melek AI":cur.dataset.nav;
  $$("#tocList a").forEach(function(a){a.classList.toggle("cur",a.dataset.t===cur.id)});
})}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* ---------- copy ---------- */
function selText(el){try{var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}}
function copy(text,el){var fail=function(){if(el)selText(el);toast("Teksnya sudah dipilih. Tekan lama lalu pilih Salin.")};
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){toast("Tersalin. Tinggal tempel.")},fail);else fail()}catch(e){fail()}}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-copy]");if(b){var sel=b.dataset.copy,el=sel?$(sel):null;if(!el){var c=b.closest(".card,.li");el=c&&c.querySelector(".prompt")}if(el)copy(el.textContent,el);return}
  var c2=e.target.closest("[data-copytext]");if(c2)copy(c2.dataset.copytext,null);
});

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
function cards(sel,arr,fn){var el=$(sel);if(el)el.innerHTML=arr.map(fn).join("")}

/* =================================================================
   GAMBAR (SVG) BERSAMA
   ================================================================= */
var FD='font-family="Newsreader, Georgia, serif"',FU='font-family="Instrument Sans, Segoe UI, sans-serif"';
function guru(x,y,s,cls){return '<g class="guru '+(cls||"")+'" transform="translate('+x+' '+y+') scale('+s+')">'+
  '<path d="M12 200 C12 150 44 126 80 126 C116 126 148 150 148 200 Z" fill="#3D6B4F"/>'+
  '<path d="M34 92 C28 40 56 14 80 14 C104 14 132 40 126 92 C130 124 118 152 80 158 C42 152 30 124 34 92 Z" fill="#B7657E"/>'+
  '<path d="M56 140 C66 150 94 150 104 140 L100 160 L60 160 Z" fill="#A4566E"/>'+
  '<ellipse cx="80" cy="80" rx="27" ry="31" fill="#E8B48F"/>'+
  '<path d="M63 66 q7 -5 13 0 M84 66 q7 -5 13 0" stroke="#3A2A22" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+
  '<g class="eyes"><ellipse cx="70" cy="76" rx="3.2" ry="3.8" fill="#2A2420"/><ellipse cx="90" cy="76" rx="3.2" ry="3.8" fill="#2A2420"/></g>'+
  '<circle cx="63" cy="90" r="5" fill="#E58C76" opacity=".45"/><circle cx="97" cy="90" r="5" fill="#E58C76" opacity=".45"/>'+
  '<ellipse class="mouth" cx="80" cy="97" rx="7.5" ry="5" fill="#8A3A3A"/></g>'}
function leaf(x,y,s,rot){return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')"><path d="M-10 0 L10 0" stroke="#5A4632" stroke-width="5" stroke-linecap="round"/><path d="M8 0 C48 -62 128 -62 168 0 C128 62 48 62 8 0 Z" fill="#4E8A3A"/><path d="M10 0 L160 0 M50 0 l24 -24 M50 0 l24 24 M96 0 l22 -22 M96 0 l22 22" stroke="#9AD6A8" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>'}
function sun(x,y,r){var rays="";for(var i=0;i<12;i++){var a=i*Math.PI/6;rays+='<path d="M'+(Math.cos(a)*(r+10)).toFixed(1)+' '+(Math.sin(a)*(r+10)).toFixed(1)+' L'+(Math.cos(a)*(r+30)).toFixed(1)+' '+(Math.sin(a)*(r+30)).toFixed(1)+'" stroke="#E0A030" stroke-width="8" stroke-linecap="round"/>'}
  return '<g transform="translate('+x+' '+y+')"><g class="spin">'+rays+'</g><circle r="'+r+'" fill="#F2C14E"/></g>'}
function arrow(d,col,lab,lx,ly){return '<path class="flowd" d="'+d+'" stroke="'+col+'" stroke-width="10" fill="none" stroke-linecap="round"/>'+(lab?'<text x="'+lx+'" y="'+ly+'" '+FU+' font-size="34" font-weight="700" fill="'+col+'">'+lab+'</text>':"")}
function stalk(x,y,s,c){return '<g transform="translate('+x+' '+y+') scale('+s+')"><g class="sway"><path d="M0 0 C-4 -40 -2 -70 0 -90 M0 0 C6 -30 18 -55 28 -70 M0 0 C-8 -30 -20 -50 -30 -62" stroke="'+(c||"#5E8F3E")+'" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="2" cy="-96" rx="5" ry="12" fill="#D9B44A"/><ellipse cx="30" cy="-74" rx="4" ry="10" fill="#D9B44A"/></g></g>'}
function lower(x,y,t){return '<g transform="translate('+x+' '+y+')"><rect width="'+(t.length*19+60)+'" height="64" rx="12" fill="#1C1B18"/><rect width="12" height="64" rx="6" fill="#F2C14E"/><text x="34" y="43" '+FU+' font-size="32" font-weight="700" fill="#FFF6E4">'+t+'</text></g>'}
/* panel diagram fotosintesis (dipakai di video, anatomi, sesudah) */
function diagram(ox,oy,s){return '<g transform="translate('+ox+' '+oy+') scale('+s+')"><rect width="760" height="560" rx="36" fill="#FFFDF7" stroke="#E4DACA" stroke-width="3"/>'+sun(120,120,52)+leaf(250,300,1.8,-12)+
  arrow("M170 170 C230 220 260 240 310 270","#E0A030","cahaya",200,165)+arrow("M420 520 C420 470 430 430 440 380","#5A86B8","air",450,510)+arrow("M700 160 C640 200 600 230 560 260","#7C7468","udara",590,140)+'</g>'}

/* ---------- Pengantar: alur studio ---------- */
var FLOW=[["Referensi","Kumpulkan 3–5 contoh gaya dari Pinterest, Behance, atau templat Canva/Powtoon dalam satu folder proyek.","bab-2"],
 ["Kartu gaya","Rumuskan selera visual menjadi kartu gaya: gaya, palet warna, suasana, dan sasaran. Kartu ini dilampirkan pada setiap brief.","bab-2"],
 ["Brief","Tuliskan brief produksi: produk, sasaran, tujuan pembelajaran, dan gaya. Brief diserahkan kepada Koordinator kantor produksi.","bab-4"],
 ["Produksi","Divisi kantor menyusun naskah, visual, video, kursus mikro, permainan, atau absensi secara bertahap.","bab-5"],
 ["Kendali mutu","Divisi Kendali Mutu menilai hasil dengan kriteria tertulis. Pendidik memeriksa ketepatan materi dan memberi keputusan akhir.","bab-4"],
 ["Ekspor","Simpan dengan format yang sesuai tujuan: WhatsApp, YouTube, proyektor, atau cetak.","bab-11"],
 ["Arsip","Simpan referensi, brief, prompt, berkas mentah, dan hasil akhir sebagai satu paket produksi yang dapat digunakan kembali.","bab-12"]];
(function(){var f=$("#flow");f.innerHTML=FLOW.map(function(s,i){return '<button type="button" aria-pressed="false"><b>'+(i+1)+'</b><span>'+s[0]+'</span></button>'}).join("");
  var bs=$$("button",f);function sh(i){pressGroup(bs,i);var s=FLOW[i];$("#flowTxt").innerHTML='<span class="sub">Langkah '+(i+1)+' · '+s[0]+'</span><p class="ui">'+esc(s[1])+'</p><a class="ui small" href="#'+s[2]+'">Buka bab terkait →</a>'}
  bs.forEach(function(b,i){b.addEventListener("click",function(){sh(i)})});sh(0)})();

/* ---------- Bab 1: sebelum/sesudah ---------- */
(function(){
  var before='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#FFFFFF"/><rect x="20" y="20" width="1560" height="860" fill="none" stroke="#3366FF" stroke-width="10" stroke-dasharray="30 12"/>'+
   '<text x="800" y="140" text-anchor="middle" font-family="Times New Roman, serif" font-size="110" font-weight="700" fill="#E0115F" text-decoration="underline">FOTOSINTESIS!!!</text>'+
   ['Fotosintesis adalah proses pembuatan makanan oleh tumbuhan hijau','dengan bantuan sinar matahari, air dan karbon dioksida yang terjadi','di dalam daun yang mengandung klorofil (zat hijau daun) dimana','hasil dari fotosintesis adalah glukosa dan oksigen yang berguna','bagi makhluk hidup lain. Faktor yang mempengaruhi fotosintesis','antara lain intensitas cahaya, suhu, ketersediaan air, kadar CO2.'].map(function(t,i){return '<text x="90" y="'+(260+i*58)+'" font-family="Arial, sans-serif" font-size="40" fill="#111">• '+t+'</text>'}).join("")+
   '<circle cx="1420" cy="720" r="90" fill="#FFFF00" stroke="#FF9900" stroke-width="8"/><text x="1420" y="735" text-anchor="middle" font-family="Comic Sans MS, cursive" font-size="40" fill="#0000CC">:)</text>'+
   '<text x="90" y="760" font-family="Comic Sans MS, cursive" font-size="54" fill="#00AA00">Selamat Belajar Anak2 ku!!</text></svg>';
  var after='<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#F4EEE2"/>'+guru(70,360,2.6)+
   '<text x="80" y="150" '+FD+' font-size="96" fill="#1C1B18">Dapur di dalam daun</text><text x="84" y="215" '+FU+' font-size="36" fill="#5A564D">Satu ide: daun memasak makanannya sendiri</text>'+
   diagram(600,250,1.08)+'<g transform="translate(1290 780)"><rect width="230" height="60" rx="30" fill="#3D6B4F"/><text x="115" y="40" text-anchor="middle" '+FU+' font-size="28" font-weight="700" fill="#FFF6E4">Kelas 4 · IPAS</text></g></svg>';
  $("#baA").innerHTML=before;$("#baB").innerHTML=after;
  var ba=$("#ba"),r=$("input",ba);function u(){ba.style.setProperty("--x",r.value+"%")}r.addEventListener("input",u);u();
})();

/* ---------- Bab 1: cek mutu ---------- */
(function(){var L=["Isi materi telah saya periksa sendiri; tidak ada fakta karangan.","Satu layar memuat satu gagasan.","Warna berasal dari satu palet, maksimal empat warna.","Tulisan terbaca dari bangku paling belakang dan dari layar ponsel.","Gambar menjelaskan materi, bukan sekadar hiasan.","Ada bagian yang mengajak peserta didik aktif.","Bahasa sesuai usia peserta didik.","Telah diuji di ponsel sebelum dibagikan."];
  var box=$("#mutu"),st=store.get("mutu",[]);box.innerHTML=L.map(function(t,i){return '<label><input type="checkbox" data-i="'+i+'"'+(st.indexOf(i)>-1?" checked":"")+'><span>'+esc(t)+'</span></label>'}).join("");
  function u(){var on=$$("input",box).filter(function(x){return x.checked}).map(function(x){return +x.dataset.i});store.set("mutu",on);var n=on.length,o=$("#mutuOut");
    o.className="fb "+(n>=7?"ok":(n>=4?"":"no"));o.innerHTML='<span class="big-num">'+n+'/8</span><strong>'+(n===8?"Layak tayang dan siap dibagikan.":n>=6?"Hampir layak. Lengkapi butir yang belum dicentang.":n>=3?"Masih pada tingkat 2. Terapkan kartu gaya pada Bab 2.":"Tahap awal. Gunakan daftar ini sebagai panduan perbaikan.")+'</strong><span>Gunakan daftar ini setiap kali sebelum membagikan bahan kepada peserta didik.</span>'}
  box.addEventListener("change",u);u()})();

/* ---------- Bab 2: sumber referensi ---------- */
cards("#srcList",[
 ["Pinterest","c-secang","Papan inspirasi","Paling praktis untuk mengumpulkan gaya. Buat papan per proyek (dapat diatur rahasia), lalu cari dengan kata kunci gaya dan topik."],
 ["Behance","c-langit","Proyek desainer","Portofolio desainer profesional, sering disertai proses kerja dan style frame video. Cocok untuk mencari standar tinggi."],
 ["Dribbble","c-lumut","Potongan desain","Ikon, karakter, tampilan aplikasi, dan permainan. Sesuai untuk referensi tampilan permainan dan absensi."],
 ["Powtoon","c-kunyit","Gaya video animasi","Galeri templat untuk memahami ritme video penjelasan: papan tulis, kartun, infografis. Tersedia paket gratis dengan batasan."],
 ["Canva","c-daun","Templat siap sunting","Ribuan templat presentasi, video, dan poster. Canva untuk Pendidikan gratis bagi pendidik yang lolos verifikasi."],
 ["Freepik dan sejenisnya","c-kayu","Ilustrasi vektor","Banyak ilustrasi flat. Sebagian gratis dengan syarat mencantumkan sumber. Baca lisensinya sebelum digunakan."]
],function(s){return '<div class="srcc '+s[1]+'"><span class="tag">'+s[2]+'</span><h4>'+s[0]+'</h4><p>'+esc(s[3])+'</p></div>'});

/* ---------- Bab 2: galeri gaya ---------- */
var STY=[
 {n:"Flat design",en:"flat illustration",c:"Bentuk sederhana, warna blok tanpa gradasi, tanpa garis tepi, bayangan tipis.",u:"Video penjelasan, infografis, slide.",kw:["flat illustration classroom","flat design infographic education","flat vector character teacher"],p:"ilustrasi flat vektor (flat design), warna blok tanpa gradasi, tanpa garis tepi, bentuk geometris sederhana, bayangan tipis",
  svg:'<rect width="160" height="120" fill="#CFE6EE"/><circle cx="124" cy="30" r="15" fill="#F2C14E"/><path d="M0 92 Q50 64 100 86 T160 80 V120 H0 Z" fill="#93AE74"/><rect x="40" y="62" width="40" height="32" fill="#C4573E"/><path d="M34 64 L60 44 L86 64 Z" fill="#3D3A33"/><rect x="55" y="76" width="10" height="18" fill="#FFF6E4"/><rect x="104" y="66" width="5" height="22" fill="#7A5A3A"/><circle cx="106" cy="60" r="13" fill="#3D6B4F"/>'},
 {n:"Isometrik",en:"isometric illustration",c:"Sudut miring 30°, terlihat 3D tapi tetap rapi dan teratur.",u:"Peta sekolah, alur proses, infografis.",kw:["isometric school illustration","isometric infographic process","isometric farm village"],p:"ilustrasi isometrik (isometric), sudut 30 derajat, warna lembut, sisi terang dan gelap yang konsisten",
  svg:'<rect width="160" height="120" fill="#EEF0F5"/><path d="M80 98 L20 66 L80 34 L140 66 Z" fill="#B3CABF"/><path d="M60 64 L80 54 L100 64 L100 82 L80 92 L60 82 Z" fill="#E9DCC6"/><path d="M80 72 L100 64 L100 82 L80 92 Z" fill="#C9B79B"/><path d="M60 64 L80 72 L80 92 L60 82 Z" fill="#DCCBB0"/><path d="M58 64 L80 50 L102 64 L80 74 Z" fill="#C4573E"/><path d="M110 74 l8 -4 l8 4 l0 10 l-8 4 l-8 -4 Z" fill="#3D6B4F"/>'},
 {n:"Potongan kertas",en:"paper cut illustration",c:"Lapisan kertas bertumpuk dengan bayangan lembut. Terasa buatan tangan.",u:"Cerita rakyat, sampul, pembuka video.",kw:["paper cut art layered landscape","papercraft illustration children","layered paper diorama"],p:"gaya potongan kertas berlapis (paper cut), bayangan lembut antar lapisan, tekstur kertas, warna hangat",
  svg:'<defs><filter id="sgp" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-3" stdDeviation="2.5" flood-opacity=".35"/></filter></defs><rect width="160" height="120" fill="#F6E7C8"/><circle cx="110" cy="34" r="16" fill="#F2C14E" filter="url(#sgp)"/><path d="M0 74 C30 50 60 70 90 56 S140 50 160 60 V120 H0 Z" fill="#B3CABF" filter="url(#sgp)"/><path d="M0 88 C40 70 80 92 120 76 S150 78 160 80 V120 H0 Z" fill="#93AE74" filter="url(#sgp)"/><path d="M0 102 C40 92 90 108 160 96 V120 H0 Z" fill="#3D6B4F" filter="url(#sgp)"/>'},
 {n:"Garis (line art)",en:"line art illustration",c:"Garis tipis, hampir tanpa warna, satu warna aksen.",u:"Lembar kerja yang dicetak, gambar mewarnai.",kw:["minimal line art education","line icon set school","one line drawing"],p:"ilustrasi garis (line art) hitam tipis di latar putih, satu warna aksen, tanpa arsiran",
  svg:'<rect width="160" height="120" fill="#FFFFFF"/><g fill="none" stroke="#1C1B18" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><circle cx="124" cy="30" r="13"/><path d="M0 92 Q50 64 100 86 T160 80"/><rect x="40" y="62" width="40" height="32"/><path d="M34 64 L60 44 L86 64"/><rect x="55" y="76" width="10" height="18"/><path d="M106 92 V70"/><circle cx="106" cy="60" r="12"/></g><circle cx="124" cy="30" r="6" fill="#E0A030"/>'},
 {n:"Cat air",en:"watercolor illustration",c:"Warna lembut bergradasi, tepi basah, terasa hangat.",u:"Cerita, puisi, pelajaran bahasa.",kw:["watercolor children book illustration","watercolor village landscape","soft watercolor animals"],p:"ilustrasi cat air (watercolor) gaya buku cerita anak, warna lembut, tepi basah, kertas bertekstur",
  svg:'<defs><filter id="sgw"><feTurbulence baseFrequency=".05" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7"/><feGaussianBlur stdDeviation="1.2"/></filter></defs><rect width="160" height="120" fill="#FBF6EC"/><g filter="url(#sgw)" opacity=".85"><ellipse cx="80" cy="34" rx="70" ry="26" fill="#BFD7E8"/><circle cx="118" cy="32" r="14" fill="#F4C96A"/><path d="M0 92 Q50 62 100 84 T160 78 V120 H0 Z" fill="#A9C48E"/><rect x="42" y="64" width="38" height="30" fill="#D98C72"/><path d="M36 66 L61 46 L86 66 Z" fill="#8C6A5A"/><circle cx="108" cy="62" r="14" fill="#6E9A5A"/></g>'},
 {n:"3D clay",en:"3D clay render",c:"Bentuk bulat empuk seperti plastisin, cahaya lembut, warna pastel.",u:"Ikon game, karakter, sampul video.",kw:["3D clay icon education","claymorphism character cute","3D clay render isometric room"],p:"render 3D gaya clay (plastisin), bentuk bulat empuk, cahaya studio lembut, warna pastel, bayangan halus",
  svg:'<defs><radialGradient id="sgc1" cx=".35" cy=".3"><stop offset="0" stop-color="#FFE9A8"/><stop offset="1" stop-color="#E0A030"/></radialGradient><radialGradient id="sgc2" cx=".35" cy=".3"><stop offset="0" stop-color="#C9E6B4"/><stop offset="1" stop-color="#5E8F3E"/></radialGradient><radialGradient id="sgc3" cx=".35" cy=".3"><stop offset="0" stop-color="#F7B9A6"/><stop offset="1" stop-color="#C4573E"/></radialGradient></defs><rect width="160" height="120" fill="#EDE6F3"/><ellipse cx="80" cy="104" rx="66" ry="10" fill="#D6CCE0"/><circle cx="46" cy="70" r="28" fill="url(#sgc2)"/><circle cx="104" cy="74" r="22" fill="url(#sgc3)"/><circle cx="118" cy="32" r="14" fill="url(#sgc1)"/>'},
 {n:"Pixel art",en:"pixel art",c:"Kotak-kotak kecil ala game jadul. Langsung bernuansa permainan.",u:"Game, absen petualang, lencana.",kw:["pixel art farm background","16-bit pixel character","pixel art game ui"],p:"pixel art 16-bit, kotak-kotak tegas, palet terbatas 8 warna, tanpa anti-aliasing",
  svg:(function(){var g='<rect width="160" height="120" fill="#8FB0CF"/>',s=8;var M=["...............ss...","..............ssss..",".....................","...........rrr.......","..........rrrrr......","..........wwwww...t..","..........wwdww..ttt.","..........wwdww...b..","gggggggggggggggggggg","gggggggggggggggggggg","dddddddddddddddddddd","dddddddddddddddddddd","dddddddddddddddddddd","dddddddddddddddddddd","dddddddddddddddddddd"];var C={s:"#F2C14E",r:"#C4573E",w:"#FFF6E4",d:"#7A5A3A",t:"#3D6B4F",b:"#5A4632",g:"#5E8F3E"};
   M.forEach(function(row,y){for(var x=0;x<row.length;x++){var c=row[x];if(C[c]&&!(c==="d"&&y<9))g+='<rect x="'+x*s+'" y="'+y*s+'" width="'+s+'" height="'+s+'" fill="'+C[c]+'"/>';if(c==="d"&&y>=10)g+='<rect x="'+x*s+'" y="'+y*s+'" width="'+s+'" height="'+s+'" fill="'+((x+y)%3?"#7A5A3A":"#6A4C30")+'"/>'}});return g})()},
 {n:"Coretan tangan",en:"doodle sketch",c:"Garis goyang seperti digambar spidol. Terkesan akrab dan tidak kaku.",u:"Catatan visual, video papan tulis.",kw:["doodle sketchnote education","whiteboard animation style","hand drawn doodle icons"],p:"gaya coretan tangan (doodle) spidol hitam di kertas bergaris, sedikit warna stabilo, garis goyang alami",
  svg:'<defs><filter id="sgd"><feTurbulence baseFrequency=".09" numOctaves="1" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs><rect width="160" height="120" fill="#FFFDF3"/>'+[20,40,60,80,100].map(function(y){return '<path d="M0 '+y+' H160" stroke="#CFE0EE" stroke-width="1"/>'}).join("")+'<g filter="url(#sgd)" fill="none" stroke="#1C1B18" stroke-width="2.4" stroke-linecap="round"><circle cx="122" cy="30" r="13"/><path d="M122 10 v-6 M140 30 h6 M136 16 l4 -4"/><path d="M34 92 h56 v-30 h-56 z M30 64 L62 42 L94 64"/><path d="M8 100 Q60 90 150 100"/></g><path d="M38 80 h48" stroke="#F7E36A" stroke-width="10" opacity=".7"/>'}
];
(function(){var host=$("#styles");host.innerHTML=STY.map(function(s,i){return '<button type="button" class="sty" aria-pressed="false" data-i="'+i+'"><svg viewBox="0 0 160 120" aria-hidden="true">'+s.svg+'</svg><span class="si"><b>'+esc(s.n)+'</b><span>'+esc(s.en)+'</span></span></button>'}).join("");
  var bs=$$(".sty",host);function sh(i){pressGroup(bs,i);var s=STY[i];$("#styDet").innerHTML='<span class="sub">'+esc(s.n)+'</span><p class="ui small"><b>Ciri-ciri:</b> '+esc(s.c)+'</p><p class="ui small"><b>Cocok untuk:</b> '+esc(s.u)+'</p><div class="ui small"><b>Kata kunci pencarian</b> (ketuk untuk salin):</div><div class="kw">'+s.kw.map(function(k){return '<code data-copytext="'+esc(k)+'">'+esc(k)+'</code>'}).join("")+'</div><div class="row"><button class="btn s" type="button" data-usestyle="'+i+'">Pakai gaya ini di kartu gaya</button></div>'}
  bs.forEach(function(b,i){b.addEventListener("click",function(){sh(i)})});sh(0);
  document.addEventListener("click",function(e){var b=e.target.closest("[data-usestyle]");if(!b)return;$("#kgGaya").value=b.dataset.usestyle;$("#kgGaya").dispatchEvent(new Event("change"));toast("Gaya dipasang di kartu gaya");$("#kgCard").scrollIntoView({behavior:RM?"auto":"smooth",block:"center"})});
})();

/* ---------- Bab 2: kartu gaya ---------- */
var PALS=[["Sawah pagi",["#FFF6E4","#F2C14E","#3D6B4F","#93AE74","#C4573E"]],["Laut biru",["#F2F6F8","#8FB0CF","#2F5D86","#F2C14E","#1C1B18"]],["Batik soga",["#F6EBDD","#C8694A","#7A4A2E","#D5A445","#2B2420"]],["Pastel ceria",["#FFF8F0","#F7B9A6","#B3CABF","#C9B6E4","#F4DDA0"]],["Malam bintang",["#1F2A3A","#3C4A73","#F2C14E","#E79AB4","#F4EFE4"]],["Hutan tropis",["#EEF3E6","#2F6B45","#93AE74","#E0A030","#5A4632"]]];
function kartuGaya(){var k=store.get("kg",null);return k}
(function(){var sel=$("#kgGaya");sel.innerHTML=STY.map(function(s,i){return '<option value="'+i+'">'+esc(s.n)+'</option>'}).join("");
  var pal=$("#kgPal");pal.innerHTML=PALS.map(function(p,i){return '<button type="button" class="swb" aria-pressed="false" title="'+esc(p[0])+'" aria-label="'+esc(p[0])+'">'+p[1].map(function(c){return '<i style="background:'+c+'"></i>'}).join("")+'</button>'}).join("");
  var pb=$$(".swb",pal),pi=0;var saved=store.get("kg",null);
  if(saved){$("#kgNama").value=saved.nama;sel.value=saved.gaya;pi=saved.pal;$("#kgRasa").value=saved.rasa;$("#kgUntuk").value=saved.untuk}
  function u(){pressGroup(pb,pi);var s=STY[+sel.value],p=PALS[pi],nm=$("#kgNama").value.trim()||"Proyek saya",rasa=$("#kgRasa").value,un=$("#kgUntuk").value.trim()||"murid";
    store.set("kg",{nama:nm,gaya:+sel.value,pal:pi,rasa:rasa,untuk:un});
    $("#kgCard").innerHTML='<div class="mh"><b>'+esc(nm)+'</b><span class="tag">Kartu gaya</span></div><div class="mv"><svg viewBox="0 0 160 120">'+s.svg+'</svg></div><div class="mt"><span><b>Gaya</b> '+esc(s.n)+'</span><span><b>Palet</b> '+esc(p[0])+'</span><span><b>Suasana</b> '+esc(rasa)+'</span><span><b>Untuk</b> '+esc(un)+'</span></div><div class="pal">'+p[1].map(function(c){return '<i style="background:'+c+'"></i>'}).join("")+'</div>';
    $("#kgOut").textContent="KARTU GAYA · "+nm+"\nGaya: "+s.p+".\nPalet (pakai hanya warna ini): "+p[1].join(", ")+" ("+p[0]+").\nSuasana: "+rasa+".\nPenonton: "+un+".\nAturan: satu objek utama per gambar, ruang kosong lega, tanpa tulisan di dalam gambar, tidak meniru tokoh atau merek terkenal.";
    document.dispatchEvent(new CustomEvent("kg"))}
  pb.forEach(function(b,i){b.addEventListener("click",function(){pi=i;u()})});
  ["#kgNama","#kgGaya","#kgRasa","#kgUntuk"].forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});u()})();
function gayaKalimat(){var k=store.get("kg",null);if(!k)return "ilustrasi flat vektor, warna cerah dan hangat";return STY[k.gaya].p+"; palet "+PALS[k.pal][1].join(", ")+"; suasana "+k.rasa}
function fillGaya(sel){var el=$(sel);if(!el)return;el.innerHTML='<option value="kg">Ikuti kartu gaya saya (Bab 2)</option>'+STY.map(function(s,i){return '<option value="'+i+'">'+esc(s.n)+'</option>'}).join("")}
function gayaDari(v){return v==="kg"?gayaKalimat():STY[+v].p}

/* =================================================================
   BAB 4: KANTOR PRODUKSI KONTEN
   ================================================================= */
var ORG=[
 {i:"🧭",n:"Koordinator Produksi",f:"Partner pengelola",t:"Menerima brief, menyusun rencana kerja bernomor, membagi tugas, memantau tenggat, dan menyerahkan hasil akhir kepada pendidik.",m:"Brief produksi dari pendidik",o:"Rencana kerja, catatan serah terima antardivisi, laporan akhir",a:"Percakapan utama, Proyek, atau Cowork",sop:"Terima brief, ulangi tujuan pembelajaran dalam satu kalimat, lalu susun rencana kerja berisi tahap, divisi, keluaran, dan urutan. Minta persetujuan pendidik sebelum memulai. Jangan melewati gerbang Kendali Mutu."},
 {i:"🔎",n:"Riset dan Kurikulum",f:"Divisi riset hukum",t:"Memetakan tujuan pembelajaran, merangkum materi dari sumber yang ditetapkan pendidik, dan mencatat miskonsepsi umum.",m:"Topik, jenjang, sumber (buku teks, modul, CP/TP)",o:"Lembar fakta bersumber dan daftar miskonsepsi",a:"NotebookLM atau AI dengan unggahan dokumen",sop:"Gunakan hanya sumber yang diberikan pendidik. Setiap fakta disertai rujukan halaman. Tandai pernyataan yang tidak ditemukan di sumber dengan [PERLU DICEK]."},
 {i:"✍️",n:"Penulis Naskah",f:"Penyusun dokumen",t:"Menyusun naskah video bertimecode, teks kursus mikro, soal, dan teks pendamping.",m:"Lembar fakta dan brief",o:"Naskah dalam tabel papan cerita, teks potongan kursus, bank soal",a:"AI teks (Claude, ChatGPT, Gemini)",sop:"Ikuti struktur pemantik–tujuan–penjelasan–contoh–pertanyaan–penutup. Kalimat maksimal 12 kata. Satu konsep per adegan. Serahkan ke Editor Bahasa dan Kendali Mutu."},
 {i:"🎨",n:"Desain Visual",f:"Tim presentasi dan grafis perkara",t:"Menjaga kartu gaya, membuat lembar karakter, ilustrasi, diagram, slide, dan sampul.",m:"Kartu gaya dan daftar aset dari naskah",o:"Aset visual bernama rapi, lembar karakter, sampul",a:"AI gambar, Canva",sop:"Semua gambar mengikuti kartu gaya. Tanpa tulisan di dalam gambar. Lampirkan lembar karakter setiap membuat adegan baru agar tokoh konsisten."},
 {i:"🎬",n:"Produksi Media",f:"Tim persidangan",t:"Merekam suara atau membuat avatar, merakit video, menambahkan teks, musik, dan transisi.",m:"Naskah final dan aset visual",o:"Video rakitan dan berkas proyek penyuntingan",a:"Ponsel, CapCut, Google Vids, alat avatar",sop:"Rakit sesuai papan cerita. Teks layar maksimal 6 kata. Musik 10–15% volume suara. Ekspor sesuai spesifikasi tujuan."},
 {i:"🧩",n:"Pengembang Interaktif",f:"Tim teknologi",t:"Merakit kursus mikro, permainan, kuis, dan absensi dalam berkas HTML atau formulir.",m:"Teks potongan, soal, dan kartu gaya",o:"Berkas HTML satu halaman atau Google Form",a:"Claude (Artifacts), ChatGPT (Canvas), Gemini (Canvas)",sop:"Satu berkas HTML yang berjalan di ponsel tanpa internet. Tombol minimal 48px. Tidak meminta data pribadi peserta didik."},
 {i:"📝",n:"Editor Bahasa",f:"Penyunting dokumen",t:"Memeriksa ejaan, tata bahasa, konsistensi istilah, dan keterbacaan sesuai usia.",m:"Naskah dan teks dari divisi lain",o:"Teks tersunting beserta daftar perubahan",a:"AI teks, KBBI daring",sop:"Gunakan ejaan baku (EYD). Pertahankan nada hangat. Tandai istilah yang perlu dijelaskan kepada peserta didik."},
 {i:"✅",n:"Kendali Mutu",f:"Peninjau senior",t:"Menilai setiap keluaran dengan rubrik tertulis dan memutuskan LOLOS atau DIKEMBALIKAN.",m:"Seluruh keluaran sebelum diserahkan",o:"Lembar penilaian, keputusan, dan daftar perbaikan per divisi",a:"AI teks dengan rubrik tetap",sop:"Nilai ketepatan materi, kesesuaian jenjang, konsistensi gaya, keterbacaan di ponsel, dan keterlibatan peserta didik (skala 1–10). Jangan memuji terlebih dahulu. Sebutkan divisi yang harus memperbaiki."},
 {i:"🗂️",n:"Arsip dan Distribusi",f:"Kepaniteraan",t:"Memberi nama berkas, menyusun paket produksi, dan menyiapkan draf pesan distribusi.",m:"Hasil yang telah LOLOS",o:"Paket produksi tersusun dan draf pesan (belum dikirim)",a:"Google Drive, konektor Gmail/Drive",sop:"Gunakan pola nama TTTT-BB_Kelas_Mapel_Topik_Jenis_vNN. Semua pesan keluar berstatus DRAF dan menunggu persetujuan pendidik."}
];
(function(){var h=$("#org");if(!h)return;
  h.innerHTML=ORG.map(function(d,i){return '<button type="button" aria-pressed="false"'+(i===0?' class="boss"':'')+'><i>'+d.i+'</i><b>'+esc(d.n)+'</b><span>Padanan: '+esc(d.f)+'</span></button>'}).join("");
  var bs=$$("button",h);function sh(i){pressGroup(bs,i);var d=ORG[i];
    $("#orgDet").innerHTML='<span class="sub">'+esc(d.n)+'</span><div class="k"><span>Tugas</span><span>'+esc(d.t)+'</span><span>Masukan</span><span>'+esc(d.m)+'</span><span>Keluaran</span><span>'+esc(d.o)+'</span><span>Alat</span><span>'+esc(d.a)+'</span></div><pre class="prompt" id="orgSop" style="margin-top:10px">PERAN\nKamu adalah Divisi '+esc(d.n)+' di kantor produksi konten pembelajaran milik [nama pendidik], pendidik [jenjang dan kelas].\n\nTUGAS\n'+esc(d.t)+'\n\nMASUKAN\n'+esc(d.m)+'\n\nKELUARAN\n'+esc(d.o)+'\n\nSOP\n'+esc(d.sop)+'\n\nBATASAN\nJangan menggunakan data pribadi peserta didik. Jangan mengirim apa pun ke luar tanpa persetujuan pendidik. Akhiri setiap pekerjaan dengan catatan serah terima untuk divisi berikutnya.</pre><div class="row"><button class="btn s" type="button" data-copy="#orgSop">Salin SOP divisi</button></div>'}
  bs.forEach(function(b,i){b.addEventListener("click",function(){sh(i)})});sh(0)})();

cards("#alurKantor",[
 ["Brief","Pendidik","Produk, sasaran, tujuan pembelajaran, gaya, tenggat"],
 ["Rencana kerja","Koordinator","Tahap, divisi, keluaran, dan urutan. Disetujui pendidik"],
 ["Riset","Riset dan Kurikulum","Lembar fakta bersumber dan miskonsepsi"],
 ["Naskah","Penulis Naskah + Editor Bahasa","Naskah papan cerita, teks kursus, soal"],
 ["Desain","Desain Visual","Aset sesuai kartu gaya dan lembar karakter"],
 ["Produksi","Produksi Media + Pengembang Interaktif","Video, kursus mikro, permainan, kuis"],
 ["Gerbang Kendali Mutu","Kendali Mutu","LOLOS, atau DIKEMBALIKAN ke divisi terkait"],
 ["Persetujuan","Pendidik","Pemeriksaan materi dan keputusan akhir"],
 ["Arsip dan distribusi","Arsip dan Distribusi","Paket produksi dan draf pesan yang menunggu izin"]
],function(s,i){return '<div class="tlc"'+(i===6?' style="border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset"':'')+'><h4>'+(i+1)+'. '+esc(s[0])+'</h4><div class="k"><span>Pelaksana</span><span>'+esc(s[1])+'</span><span>Keluaran</span><span>'+esc(s[2])+'</span></div></div>'});

(function(){if(!$("#bOut"))return;fillGaya("#bGaya");
  var PR={video:"Video pembelajaran 3 menit (16:9) beserta berkas SRT dan sampul",kursus:"Kursus mikro 4 potongan dalam satu berkas HTML, setiap potongan 3–5 menit dengan 2 soal",game:"Permainan edukatif satu berkas HTML dengan 3 level dan 12 soal",paket:"Paket lengkap: video 3 menit, kursus mikro 4 potongan, dan kuis 10 soal"};
  function u(){var v=function(x){return $(x).value.trim()},mode=$("#bMode").value,j=$("#bJenis").value;
    var head=mode==="satu"?"PERAN\nDalam percakapan ini, kamu menjalankan kantor produksi konten pembelajaran. Kamu berganti peran secara bergiliran: Koordinator, Riset dan Kurikulum, Penulis Naskah, Desain Visual, Produksi Media, Pengembang Interaktif, Editor Bahasa, Kendali Mutu, serta Arsip dan Distribusi. Tulis nama divisi di awal setiap bagian.\n\n":"KEPADA\nKoordinator Produksi. Bagikan pekerjaan kepada divisi sesuai SOP masing-masing.\n\n";
    $("#bOut").textContent=head+"BRIEF PRODUKSI\nProduk: "+PR[j]+"\nSasaran: "+v("#bKelas")+"\nTopik: "+v("#bTopik")+"\nTujuan pembelajaran: peserta didik mampu "+v("#bTujuan")+"\nGaya visual: "+gayaDari($("#bGaya").value)+"\nSumber materi: [lampirkan buku teks atau modul yang digunakan]\nTenggat: [tanggal]\n\nALUR KERJA\n1. Koordinator: susun rencana kerja (tahap, divisi, keluaran). BERHENTI dan minta persetujuan saya.\n2. Riset dan Kurikulum: lembar fakta dengan rujukan dari sumber terlampir; tandai [PERLU DICEK] bila tidak ditemukan.\n3. Penulis Naskah dan Editor Bahasa: naskah atau teks dalam bahasa Indonesia yang baik dan sesuai usia.\n4. Desain Visual: daftar aset dan deskripsi visual sesuai gaya.\n5. Produksi Media atau Pengembang Interaktif: rakit produk.\n6. Kendali Mutu: nilai dengan skala 1–10 (ketepatan materi, kesesuaian jenjang, konsistensi gaya, keterbacaan di ponsel, keterlibatan). Putuskan LOLOS atau DIKEMBALIKAN beserta divisi yang memperbaiki. BERHENTI dan laporkan kepada saya.\n7. Arsip dan Distribusi: nama berkas, struktur paket produksi, dan draf pesan untuk peserta didik atau orang tua. JANGAN dikirim.\n\nBATASAN\nTanpa data pribadi peserta didik. Tanpa fakta yang tidak bersumber. Tanyakan maksimal 2 hal yang belum jelas sebelum mulai."}
  ["#bJenis","#bKelas","#bTopik","#bTujuan","#bGaya","#bMode"].forEach(function(x){$(x).addEventListener("input",u);$(x).addEventListener("change",u)});document.addEventListener("kg",u);u()})();

/* ---------- Bab 5: sembilan tahap produksi video ---------- */
var VSTG=[
 {n:"Analisis kebutuhan",f:"Praproduksi",d:"Koordinator + pendidik",w:"15 menit",tj:"Menetapkan untuk siapa, untuk apa, dan dalam kondisi apa video ditonton.",lk:["Rumuskan satu tujuan pembelajaran yang dapat diamati","Tentukan sasaran, durasi, rasio layar, dan tempat menonton (kelas, rumah, ponsel orang tua)","Tentukan pembawa materi: wajah sendiri, avatar, karakter, atau suara saja","Tuliskan dalam brief produksi (Bab 4)"],o:"Brief produksi yang disetujui",al:"Perakit brief, AI teks",ck:["Tujuan hanya satu dan dapat diukur","Durasi realistis (2–4 menit untuk SD)","Cara distribusi sudah diketahui"],p:"Berperanlah sebagai Koordinator Produksi. Berdasarkan brief berikut, ulangi tujuan pembelajaran dalam satu kalimat, lalu sebutkan 3 risiko produksi yang perlu diantisipasi.\n\n[tempel brief]"},
 {n:"Riset dan verifikasi",f:"Praproduksi",d:"Riset dan Kurikulum",w:"20 menit",tj:"Memastikan seluruh isi benar dan bersumber sebelum naskah ditulis.",lk:["Unggah buku teks atau modul yang digunakan sekolah","Minta lembar fakta dengan rujukan halaman","Minta daftar miskonsepsi yang umum pada peserta didik","Periksa sendiri setiap fakta penting"],o:"Lembar fakta bersumber dan daftar miskonsepsi",al:"NotebookLM, AI dengan unggahan dokumen",ck:["Setiap fakta memiliki rujukan","Tidak ada pernyataan bertanda [PERLU DICEK] yang tersisa","Istilah sesuai buku teks"],p:"Berperanlah sebagai Divisi Riset dan Kurikulum. Dari dokumen terlampir saja, susun lembar fakta tentang [topik] untuk [kelas]: 5–7 fakta kunci dengan rujukan halaman, 3 miskonsepsi umum, dan 5 istilah beserta penjelasan sederhana. Tandai [PERLU DICEK] bila tidak ditemukan di dokumen."},
 {n:"Naskah",f:"Praproduksi",d:"Penulis Naskah + Editor Bahasa",w:"30 menit",tj:"Menyusun narasi yang jelas, hangat, dan sesuai durasi.",lk:["Gunakan perakit prompt naskah di bawah","Ikuti struktur pemantik hingga penutup","Bacakan dengan nyaring sambil mengukur waktu","Serahkan ke Editor Bahasa, lalu Kendali Mutu"],o:"Naskah bertimecode (sekitar 130 kata per menit)",al:"AI teks",ck:["Satu konsep per adegan","Kalimat maksimal 12 kata","Durasi baca sesuai target","Ada satu jeda pertanyaan"],p:"Berperanlah sebagai Divisi Editor Bahasa. Periksa naskah berikut: ejaan, kalimat yang terlalu panjang (lebih dari 12 kata), dan istilah yang belum dijelaskan untuk [kelas]. Tampilkan sebagai tabel: kalimat asli | masalah | usulan perbaikan.\n\n[tempel naskah]"},
 {n:"Papan cerita dan daftar bidikan",f:"Praproduksi",d:"Penulis Naskah + Desain Visual",w:"20 menit",tj:"Menentukan apa yang tampil di layar untuk setiap kalimat.",lk:["Ubah naskah menjadi tabel adegan","Tentukan jenis bidikan: dekat, setengah badan, grafis penuh","Tentukan teks layar (maksimal 6 kata) dan posisi","Susun daftar aset yang harus dibuat"],o:"Tabel papan cerita dan daftar aset",al:"AI teks, Canva (papan cerita visual)",ck:["Setiap kalimat memiliki visual penjelas","Visual berganti setiap 5–8 detik","Rasio layar sudah ditetapkan"],p:"Ubah naskah berikut menjadi papan cerita: no. adegan | waktu | narasi | visual | teks layar (maks. 6 kata) | jenis bidikan | catatan suara/musik. Di bawahnya, buat daftar aset yang harus dibuat Divisi Desain Visual beserta nama berkasnya.\n\n[tempel naskah final]"},
 {n:"Aset visual",f:"Praproduksi",d:"Desain Visual",w:"40 menit",tj:"Membuat seluruh gambar dengan gaya yang konsisten.",lk:["Lampirkan kartu gaya pada setiap permintaan","Buat lembar karakter jika ada tokoh","Buat semua aset dalam satu percakapan","Simpan dengan nama sesuai daftar aset"],o:"Folder 03_aset berisi gambar bernama rapi dan sampul",al:"AI gambar, Canva",ck:["Gaya konsisten antaradegan","Tanpa tulisan di dalam gambar","Tidak meniru tokoh atau merek terkenal","Lisensi aset dari luar sudah diperiksa"],p:"Berperanlah sebagai Divisi Desain Visual. Gunakan kartu gaya berikut: [tempel kartu gaya]. Buat gambar untuk adegan [nomor]: [deskripsi visual dari papan cerita]. Rasio 16:9, satu objek utama, ruang kosong di sisi kanan untuk teks, tanpa tulisan di dalam gambar."},
 {n:"Suara dan pembawa materi",f:"Produksi",d:"Produksi Media",w:"30 menit",tj:"Menghasilkan narasi yang jelas dan pembawa materi yang meyakinkan.",lk:["Rekam suara per adegan di ruangan tidak bergema, ponsel 20 cm dari mulut","Atau buat avatar dari naskah di alat avatar","Untuk wajah sendiri: dinding polos, cahaya jendela dari depan, ponsel sejajar mata","Dengarkan ulang dan ulangi adegan yang kurang jelas"],o:"Berkas suara per adegan atau klip avatar",al:"Perekam ponsel, HeyGen, Synthesia, Google Vids",ck:["Suara jelas, tidak pecah, tanpa gema","Pengucapan istilah benar","Gerak bibir avatar sesuai"],p:"Berperanlah sebagai pelatih vokal. Tandai naskah berikut untuk direkam: beri tanda / untuk jeda pendek, // untuk jeda panjang, dan HURUF KAPITAL untuk kata yang ditekankan. Sebutkan juga kata yang sulit diucapkan beserta cara membacanya.\n\n[tempel naskah]"},
 {n:"Penyuntingan",f:"Pascaproduksi",d:"Produksi Media",w:"45 menit",tj:"Merakit seluruh bahan menjadi video yang mengalir.",lk:["Susun klip sesuai papan cerita","Tambahkan label bawah dan teks layar","Buat teks terjemahan otomatis, lalu periksa ejaannya","Tambahkan musik 10–15% volume dan transisi sederhana","Tambahkan penanda bab dan jeda pertanyaan"],o:"Draf video v01 dan berkas proyek penyuntingan",al:"CapCut, Google Vids, Canva",ck:["Urutan sesuai papan cerita","Teks terjemahan bebas salah ketik","Efek tidak berlebihan"],p:"Saya menyunting video [judul] berdurasi [durasi] di [nama aplikasi]. Berdasarkan papan cerita berikut, susun daftar penanda bab (waktu dan judul), teks label bawah untuk setiap adegan, dan saran transisi sederhana.\n\n[tempel papan cerita]"},
 {n:"Kendali mutu",f:"Kendali mutu",d:"Kendali Mutu + pendidik",w:"15 menit",tj:"Memastikan video layak tayang sebelum sampai ke peserta didik.",lk:["Tonton di ponsel tanpa suara: apakah tetap dapat dipahami?","Tonton dengan suara: apakah narasi jelas?","Gunakan rubrik Kendali Mutu","Uji kepada 2–3 peserta didik bila memungkinkan"],o:"Lembar penilaian dan keputusan LOLOS atau DIKEMBALIKAN",al:"Rubrik, AI teks untuk memeriksa naskah dan transkrip",ck:["Fakta sesuai lembar fakta","Teks terbaca di layar ponsel","Durasi sesuai target","Tidak ada data pribadi peserta didik"],p:"Berperanlah sebagai Divisi Kendali Mutu yang ketat tetapi adil. Berikut transkrip dan papan cerita video. Nilai dengan skala 1–10: ketepatan materi, kesesuaian untuk [kelas], kejelasan visual, keterbacaan teks di ponsel, dan keterlibatan peserta didik. Sebutkan 3 kelemahan terbesar beserta divisi yang harus memperbaiki, lalu putuskan LOLOS atau DIKEMBALIKAN."},
 {n:"Ekspor, distribusi, arsip",f:"Distribusi",d:"Arsip dan Distribusi",w:"15 menit",tj:"Menyerahkan video dalam format yang tepat dan menyimpannya untuk digunakan kembali.",lk:["Ekspor sesuai tujuan (Bab 11)","Unggah ke YouTube sebagai Tidak Publik atau bagikan berkasnya","Siapkan judul, deskripsi, penanda bab, dan pesan untuk orang tua","Simpan paket produksi lengkap (Bab 12)"],o:"MP4, SRT, sampul, dan paket produksi tersimpan",al:"Penyunting video, YouTube, Google Drive",ck:["Nama berkas sesuai pola","Berkas mentah ikut tersimpan","Pesan distribusi disetujui pendidik sebelum dikirim"],p:"Berperanlah sebagai Divisi Arsip dan Distribusi. Untuk video [judul] bagi [kelas], susun: judul YouTube (maks. 60 karakter), deskripsi 3 kalimat, penanda bab dari papan cerita berikut, dan pesan WhatsApp untuk orang tua (maks. 60 kata). Semua berstatus DRAF.\n\n[tempel papan cerita]"}
];
(function(){var h=$("#vstg");if(!h)return;
  h.innerHTML=VSTG.map(function(x,i){return '<button type="button" aria-pressed="false"><b>Tahap '+(i+1)+' · '+esc(x.f)+'</b><span>'+esc(x.n)+'</span></button>'}).join("");
  var bs=$$("button",h);function sh(i){pressGroup(bs,i);var x=VSTG[i];
    $("#vstgDet").innerHTML='<span class="sub">Tahap '+(i+1)+' dari 9</span><h4>'+esc(x.n)+'</h4><div class="meta"><span class="tag">'+esc(x.f)+'</span><span class="tag">Divisi: '+esc(x.d)+'</span><span class="tag">Estimasi: '+esc(x.w)+'</span></div><p class="ui">'+esc(x.tj)+'</p>'+
      '<div class="two"><div><b class="ui small">Langkah kerja</b><ol>'+x.lk.map(function(l){return "<li>"+esc(l)+"</li>"}).join("")+'</ol></div><div><b class="ui small">Kriteria mutu</b><ul>'+x.ck.map(function(l){return "<li>"+esc(l)+"</li>"}).join("")+'</ul></div></div>'+
      '<p class="ui small"><b>Keluaran:</b> '+esc(x.o)+'<br><b>Alat:</b> '+esc(x.al)+'</p><pre class="prompt" id="vstgP">'+esc(x.p)+'</pre><div class="row"><button class="btn s" type="button" data-copy="#vstgP">Salin prompt tahap ini</button>'+(i<8?'<button class="btn o s" type="button" data-vnext>Tahap berikutnya →</button>':'')+'</div>'}
  bs.forEach(function(b,i){b.addEventListener("click",function(){sh(i)})});
  $("#vstgDet").addEventListener("click",function(e){if(!e.target.closest("[data-vnext]"))return;var i=bs.findIndex(function(b){return b.getAttribute("aria-pressed")==="true"});if(i<8)sh(i+1)});sh(0)})();

/* =================================================================
   BAB 4: VIDEO INTERAKTIF
   ================================================================= */
var VT=46,CH=[["Pemantik",0],["Perkenalan",6],["Penjelasan",16],["Contoh",28.4],["Ringkasan",38]],
 CUE=[[0.3,5.8,"Pernahkah kalian bertanya, mengapa hampir semua daun berwarna hijau?"],[6.2,10.6,"Halo, anak-anak! Saya Bu Rani. Hari ini kita akan mengungkap rahasia daun."],[10.8,15.8,"Di dalam daun terdapat zat hijau yang bernama klorofil."],
  [16.2,21.8,"Klorofil berfungsi menangkap cahaya matahari."],[22,27.8,"Dengan air dari akar dan udara, daun membuat makanannya sendiri."],
  [28.4,33,"Padi di sawah juga melakukan hal yang sama."],[33.2,37.8,"Semakin cukup cahayanya, semakin hijau dan subur padinya."],[38.2,42.8,"Jadi, ingat tiga hal: klorofil, cahaya matahari, dan dapur daun."],[43,46,"Tugas kalian: amati tiga daun di halaman sekolah."]],
 QT=28.05;
(function(){
  var vs=$("#vs");
  var field="";for(var r=0;r<4;r++)for(var c=0;c<14;c++)field+=stalk(80+c*105+(r%2)*50,560+r*95,1+r*.25);
  vs.innerHTML='<svg viewBox="0 0 1600 900" aria-hidden="true">'+
   '<g class="scn" data-s="0" data-e="6"><rect width="1600" height="900" fill="#F4EEE2"/><circle cx="1300" cy="200" r="260" fill="#EADFC8"/><g class="sway" style="transform-origin:50% 100%">'+leaf(980,470,2.4,-28)+'</g>'+
     '<g transform="translate(120 250)"><rect width="250" height="56" rx="28" fill="#3D6B4F"/><text x="125" y="38" text-anchor="middle" '+FU+' font-size="28" font-weight="700" fill="#FFF6E4">IPAS · Kelas 4</text></g>'+
     '<text x="120" y="420" '+FD+' font-size="118" fill="#1C1B18">Kenapa daun</text><text x="120" y="545" '+FD+' font-size="118" font-style="italic" fill="#3D6B4F">berwarna hijau?</text></g>'+
   '<g class="scn" data-s="6" data-e="16"><rect width="1600" height="900" fill="#F4EEE2"/>'+guru(90,330,2.85,"vg")+lower(90,70,"Rahasia daun")+
     '<g transform="translate(720 170)"><rect width="760" height="560" rx="36" fill="#FFFDF7" stroke="#E4DACA" stroke-width="3"/>'+leaf(120,300,2.9,-8)+
     '<g class="pop" data-at="11"><circle cx="420" cy="290" r="70" fill="none" stroke="#C4573E" stroke-width="8"/><path d="M480 250 L560 170" stroke="#C4573E" stroke-width="8"/><rect x="520" y="100" width="210" height="76" rx="16" fill="#C4573E"/><text x="625" y="150" text-anchor="middle" '+FU+' font-size="38" font-weight="700" fill="#fff">klorofil</text></g></g></g>'+
   '<g class="scn" data-s="16" data-e="28.4"><rect width="1600" height="900" fill="#F4EEE2"/>'+lower(90,70,"Fotosintesis = dapur daun")+diagram(380,180,1.12)+
     '<g class="pop" data-at="23"><g transform="translate(1260 470)"><rect width="250" height="76" rx="38" fill="#E0A030"/><text x="125" y="50" text-anchor="middle" '+FU+' font-size="34" font-weight="700" fill="#1C1B18">gula (makanan)</text></g></g>'+
     '<g class="pop" data-at="25"><g transform="translate(1260 570)"><rect width="250" height="76" rx="38" fill="#8FB0CF"/><text x="125" y="50" text-anchor="middle" '+FU+' font-size="34" font-weight="700" fill="#1C1B18">oksigen</text></g></g></g>'+
   '<g class="scn" data-s="28.4" data-e="38"><rect width="1600" height="900" fill="#CFE6EE"/>'+sun(1250,160,70)+'<path d="M0 520 C300 420 600 500 900 440 S1400 420 1600 470 V900 H0 Z" fill="#B3CABF"/><rect y="560" width="1600" height="340" fill="#A9C48E"/>'+field+
     lower(90,70,"Contoh dekat: sawah")+'<g transform="translate(1150 380)"><circle cx="210" cy="250" r="230" fill="#F4EEE2" opacity=".0"/></g>'+guru(1130,410,2.4,"vg2")+'</g>'+
   '<g class="scn" data-s="38" data-e="46.1"><rect width="1600" height="900" fill="#3D6B4F"/><text x="120" y="190" '+FD+' font-size="100" fill="#FFF6E4">Ingat 3 hal ini</text>'+
     [["Daun hijau karena ada klorofil",39.5],["Klorofil menangkap cahaya matahari",41],["Daun memasak makanannya sendiri",42.5]].map(function(p,i){return '<g class="pop" data-at="'+p[1]+'"><circle cx="150" cy="'+(320+i*120)+'" r="34" fill="#F2C14E"/><text x="150" y="'+(334+i*120)+'" text-anchor="middle" '+FD+' font-size="44" fill="#1C1B18">'+(i+1)+'</text><text x="220" y="'+(336+i*120)+'" '+FU+' font-size="50" font-weight="600" fill="#FFF6E4">'+p[0]+'</text></g>'}).join("")+
     '<g class="pop" data-at="43.2"><rect x="120" y="700" width="1000" height="90" rx="45" fill="#F2C14E"/><text x="170" y="760" '+FU+' font-size="40" font-weight="700" fill="#1C1B18">Tugas: amati 3 daun di halaman sekolah</text></g>'+leaf(1200,560,1.6,-30)+'</g>'+
   '</svg><div class="vcc" id="vcc"></div><button class="vbig" type="button" id="vBig" aria-label="Putar video"><span></span></button>';
  var t=0,playing=false,last=0,asked=false,cc=true,voice=false,lastCue=-1,scn=$$(".scn",vs),pops=$$(".pop",vs),seek=$("#vSeek"),pb=$("#vPlay"),big=$("#vBig"),cap=$("#vcc"),qv=null;
  $("#vChap").innerHTML=CH.map(function(c,i){return '<button type="button" data-t="'+c[1]+'">'+(i+1)+'. '+c[0]+'</button>'}).join("");
  function fmt(x){x=Math.floor(x);return Math.floor(x/60)+":"+("0"+x%60).slice(-2)}
  function speak(tx){try{if(!voice||!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(tx);u.lang="id-ID";u.rate=1.05;var v=speechSynthesis.getVoices().filter(function(v){return /^id|in-ID/i.test(v.lang)})[0];if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
  function render(){scn.forEach(function(g){var s=+g.dataset.s,e=+g.dataset.e;g.classList.toggle("on",t>=s&&t<e)});
    pops.forEach(function(p){p.classList.toggle("in",t>=+p.dataset.at)});
    var ci=-1;for(var i=0;i<CUE.length;i++)if(t>=CUE[i][0]&&t<CUE[i][1])ci=i;
    cap.textContent=cc&&ci>-1?CUE[ci][2]:"";
    var talking=ci>-1&&((t>=6&&t<16)||(t>=28.4&&t<38));vs.classList.toggle("talk",talking&&playing);
    if(ci!==lastCue){lastCue=ci;if(ci>-1&&playing)speak(CUE[ci][2])}
    seek.value=Math.round(t*10);$("#vTime").textContent=fmt(t)+" / "+fmt(VT);
    var ch=0;CH.forEach(function(c,i){if(t>=c[1])ch=i});$$("#vChap button").forEach(function(b,i){b.classList.toggle("on",i===ch)})}
  function loop(now){if(!playing)return;var dt=(now-last)/1000;last=now;var nt=t+Math.min(dt,.1);
    if(!asked&&t<QT&&nt>=QT){t=QT;render();quiz();return}
    t=nt;if(t>=VT){t=VT;render();pause();return}render();requestAnimationFrame(loop)}
  function play(){if(qv)return;if(t>=VT){t=0;asked=false;lastCue=-1}playing=true;vs.classList.remove("paused");big.hidden=true;pb.textContent="❚❚";pb.setAttribute("aria-label","Jeda");last=performance.now();lastCue=-1;requestAnimationFrame(loop)}
  function pause(){playing=false;vs.classList.add("paused");vs.classList.remove("talk");big.hidden=false;pb.textContent="▶";pb.setAttribute("aria-label","Putar");try{speechSynthesis.cancel()}catch(e){}}
  function quiz(){pause();big.hidden=true;qv=document.createElement("div");qv.className="vq";
    qv.innerHTML='<small>Jeda bertanya</small><b>Apa nama zat hijau di dalam daun?</b><div class="opts"><button type="button">Oksigen</button><button type="button" data-ok>Klorofil</button><button type="button">Glukosa</button></div><small id="vqm">Pilih satu jawaban untuk lanjut</small>';
    vs.appendChild(qv);speak("Apa nama zat hijau di dalam daun?");
    $$("button",qv).forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();if(b.hasAttribute("data-ok")){b.classList.add("r");$("#vqm",qv).textContent="Benar! Video dilanjutkan…";setTimeout(function(){qv.remove();qv=null;asked=true;play()},900)}else{b.classList.add("x");$("#vqm",qv).textContent="Belum tepat. Ingat kembali penjelasan Bu Rani."}})})}
  vs.addEventListener("click",function(e){if(e.target.closest(".vq"))return;playing?pause():play()});
  pb.addEventListener("click",function(){playing?pause():play()});
  seek.addEventListener("input",function(){if(qv){qv.remove();qv=null}t=seek.value/10;if(t<QT)asked=false;render()});
  $("#vChap").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(qv){qv.remove();qv=null}t=+b.dataset.t;asked=t>QT;lastCue=-1;render();if(!playing)play()});
  $("#vCC").addEventListener("click",function(){cc=!cc;this.setAttribute("aria-pressed",cc);render()});
  $("#vVoice").addEventListener("click",function(){voice=!voice;this.setAttribute("aria-pressed",voice);if(!window.speechSynthesis){toast("Perangkat ini belum mendukung suara otomatis");return}toast(voice?"Suara dinyalakan":"Suara dimatikan");if(!voice)try{speechSynthesis.cancel()}catch(e){}});
  document.addEventListener("visibilitychange",function(){if(document.hidden&&playing)pause()});
  render();
})();

/* ---------- Bab 4: anatomi frame ---------- */
(function(){var h=$("#anat2");
  h.innerHTML='<div class="vp"><div class="vscreen" style="cursor:default"><svg viewBox="0 0 1600 900" aria-hidden="true"><rect width="1600" height="900" fill="#F4EEE2"/>'+guru(70,330,2.85)+lower(80,70,"Fotosintesis = dapur daun")+diagram(640,190,1.08)+
   '<rect x="430" y="790" width="740" height="70" rx="12" fill="#111" opacity=".82"/><text x="800" y="836" text-anchor="middle" '+FU+' font-size="32" font-weight="700" fill="#fff">Klorofil berfungsi menangkap cahaya matahari.</text>'+
   '<g transform="translate(1440 70)"><circle r="46" fill="#C4573E"/><text y="16" text-anchor="middle" '+FD+' font-size="52" fill="#fff">?</text></g></svg></div>'+
   '<div class="vchap" style="pointer-events:none"><button class="">1. Pemantik</button><button>2. Perkenalan</button><button class="on">3. Penjelasan</button><button>4. Contoh</button><button>5. Ringkasan</button></div></div>';
  var pins=[[1,"17%","58%"],[2,"68%","42%"],[3,"4%","11%"],[4,"76%","76%"],[5,"3%","93%"],[6,"90%","9%"]];
  var host=$(".vp",h);host.style.position="relative";pins.forEach(function(p){var s=document.createElement("span");s.className="pin";s.textContent=p[0];s.style.left=p[1];s.style.top=p[2];s.style.transform="translate(-50%,-50%)";host.appendChild(s)})})();

/* ---------- Bab 4: perakit naskah ---------- */
(function(){var ids=["#vTopik","#vKelas","#vDur","#vBawa","#vFormat","#vContoh"];
  function u(){var v=ids.map(function(s){return $(s).value.trim()});var dur=v[2],vert=/9:16/.test(v[4]);
    $("#vOut").textContent="PERAN\nKamu adalah Divisi Penulis Naskah di kantor produksi konten pembelajaran. Saya pendidik "+v[1]+".\n\nTUGAS\nSusun naskah video "+dur+" tentang \""+v[0]+"\". Pembawa materi: "+v[3]+". Format "+v[4]+".\n\nSTRUKTUR\n1. Pemantik (0–10 detik): pertanyaan atau peristiwa yang menimbulkan rasa ingin tahu\n2. Tujuan: \"Setelah menonton video ini, kalian dapat …\"\n3. Penjelasan: satu konsep, kalimat pendek\n4. Contoh dekat: "+(v[5]||"kehidupan di desa")+"\n5. Satu jeda pertanyaan dengan waktu berpikir 5 detik\n6. Penutup: ringkasan tiga poin dan satu tugas kecil\n\nATURAN BAHASA\nBahasa Indonesia yang baik, hangat, dan mudah dipahami peserta didik. Kalimat maksimal 12 kata. Jelaskan setiap istilah baru. Tempo narasi sekitar 130 kata per menit.\n\nKELUARAN\nTampilkan sebagai TABEL papan cerita dengan kolom: no. adegan | waktu | narasi | visual | teks layar (maks. 6 kata) | jenis bidikan | catatan suara/musik"+(vert?" | posisi teks (aman dari tepi atas dan bawah)":"")+".\nGaya visual untuk kolom visual: "+gayaKalimat()+".\nDi bawah tabel, tuliskan daftar aset yang perlu dibuat oleh Divisi Desain Visual.\n\nSebelum menulis, ajukan maksimal 2 pertanyaan tentang peserta didik saya. Setelah naskah selesai, serahkan kepada Kendali Mutu untuk diperiksa."}
  ids.forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});document.addEventListener("kg",u);u()})();

/* ---------- Bab 4: alat video ---------- */
cards("#toolList",[
 ["HeyGen","Avatar AI dari naskah","Hingga 3 video per bulan, maksimal 1 menit, dengan watermark. Kuota dapat berbeda per negara.","Ratusan avatar siap pakai, avatar dari diri sendiri, lebih dari 30 bahasa."],
 ["Synthesia","Avatar AI dari naskah","Paket Basic gratis: 10 menit video per bulan, 9 avatar, dengan watermark.","Starter mulai US$19/bulan, atau US$14/bulan dengan pembayaran tahunan."],
 ["Google Vids","Penyunting video dengan AI dari Google","Akun Google pribadi: membuat dan menyunting video, termasuk kuota bulanan fitur AI (halaman bantuan Google per 10 Des 2026 menyebut 50 kredit, 60 detik klip video AI, dan 6 avatar AI per bulan).","Kuota akun pribadi berbeda dengan paket Google AI berbayar. Angka sering berubah; periksa halaman bantuan sebelum digunakan."],
 ["CapCut","Penyunting video","Gratis dengan kredit AI terbatas. Ekspor bawaan 720p, dapat lebih tinggi tergantung perangkat. Pada pengujian November 2026, teks otomatis dan avatar AI berlabel Pro.","Pro sekitar US$19,99/bulan."],
 ["Canva","Desain, presentasi, video","Canva untuk Pendidikan gratis bagi pendidik yang lolos verifikasi, termasuk banyak fitur premium dan alat AI.","Unggul untuk visual, templat video, dan perakitan video sederhana."],
 ["Powtoon","Video animasi penjelasan","Tersedia paket gratis dengan watermark dan batasan ekspor.","Unggul pada gaya kartun, papan tulis, dan infografis bergerak."]
],function(s){return '<div class="tlc"><h4>'+s[0]+'</h4><div class="k"><span>Jenis</span><span>'+esc(s[1])+'</span><span>Gratisnya</span><span>'+esc(s[2])+'</span><span>Catatan</span><span>'+esc(s[3])+'</span></div><span class="tag v">periksa ulang sebelum digunakan</span></div>'});

/* =================================================================
   BAB 5: GAME PANEN PECAHAN
   ================================================================= */
(function(){var host=$("#g2");
  function plot(n,k){var cols=n<=4?n:n/2,rows=n<=4?1:2,w=300/cols,h=150/rows,s='<svg viewBox="0 0 340 200" aria-hidden="true"><circle cx="300" cy="34" r="20" fill="#F2C14E"/><rect x="20" y="30" width="300" height="150" rx="6" fill="#6FA35A"/>';
    for(var i=0;i<n;i++){var c=i%cols,r=Math.floor(i/cols),x=20+c*w,y=30+r*h,done=i<k;s+='<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(w-6)+'" height="'+(h-6)+'" rx="5" fill="'+(done?"#E8B84A":"#6FA35A")+'"/>';
      for(var j=0;j<3;j++)s+='<path d="M'+(x+w*(j+1)/4)+' '+(y+h-10)+' q-4 -'+(h*.35)+' 4 -'+(h*.6)+'" stroke="'+(done?"#B8862A":"#3D6B4F")+'" stroke-width="3" fill="none" stroke-linecap="round"/>'}
    return s+'<rect x="20" y="30" width="300" height="150" rx="6" fill="none" stroke="#3D3A33" stroke-width="4"/></svg>'}
  function fr(a,b){return '<span class="fr"><i>'+a+'</i><i>'+b+'</i></span>'}
  function gen(lv){var ns=lv===1?[2,3,4]:lv===2?[4,6,8]:[6,8],n=ns[Math.floor(Math.random()*ns.length)],k=1+Math.floor(Math.random()*(n-1));
    var pool=[];[2,3,4,5,6,8].forEach(function(b){for(var a=1;a<b;a++){if(a*n===k*b)continue;var sc=(b===n?0:1)+(a===k?0:1)+Math.random();pool.push([a,b,sc])}});
    pool.sort(function(x,y){return x[2]-y[2]});var opts=[[k,n]];for(var i=0;i<pool.length&&opts.length<3;i++){var c=pool[i];if(!opts.some(function(o){return o[0]*c[1]===c[0]*o[1]}))opts.push([c[0],c[1]])}
    opts.sort(function(){return Math.random()-.5});return {n:n,k:k,opts:opts}}
  var lv=1,q=0,score=0,lives=3,combo=0,timer=null,tl=0,sound=true,AC=null,total=0;
  function beep(f,d){if(!sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.type="triangle";g.gain.setValueAtTime(.12,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
  function confetti(){var c=document.createElement("div");c.className="confetti";var cols=["#F2C14E","#C4573E","#3D6B4F","#8FB0CF","#E79AB4"];for(var i=0;i<40;i++){var p=document.createElement("i");p.style.left=Math.random()*100+"%";p.style.background=cols[i%5];p.style.animationDelay=Math.random()*.5+"s";c.appendChild(p)}host.appendChild(c);setTimeout(function(){c.remove()},2200)}
  function frame(inner){host.innerHTML='<div class="g2top"><span><span class="gname">Panen Pecahan · </span>Level '+lv+'</span><span>Skor '+score+'</span><span class="hearts">'+"♥".repeat(lives)+'<span style="opacity:.3">'+"♥".repeat(3-lives)+'</span></span><button type="button" class="tbtn" id="g2snd" style="border-color:#FFF6E4;color:#FFF6E4;min-height:28px;padding:2px 10px">'+(sound?"Suara: on":"Suara: off")+'</button></div><span class="combo" id="g2c"></span>'+inner;
    $("#g2snd",host).addEventListener("click",function(){sound=!sound;this.textContent=sound?"Suara: on":"Suara: off"})}
  function start(){host.innerHTML='<div class="g2start"><span class="sub" style="color:#FFF6E4">Game contoh · Matematika kelas 3</span><h4>Panen Pecahan</h4><p style="max-width:30ch">Bantu Pak Tani! Tentukan berapa bagian sawah yang sudah dipanen (petak kuning). Tiga level, tiga nyawa.</p><button class="btn" type="button" id="g2go">Mulai main</button></div>';
    $("#g2go",host).addEventListener("click",function(){lv=1;q=0;score=0;lives=3;combo=0;total=0;next()})}
  function next(){clearInterval(timer);if(lives<=0)return end(false);if(q>=4){if(lv>=3)return end(true);lvl();return}
    var Q=gen(lv);q++;frame('<div class="g2body"><div class="g2tm"><i id="g2t"></i></div><div class="g2scene">'+plot(Q.n,Q.k)+'</div><div class="g2q">Berapa bagian sawah yang sudah dipanen? <span style="font-weight:500;opacity:.6">('+q+'/4)</span></div><div class="g2opts">'+Q.opts.map(function(o,i){return '<button type="button" data-i="'+i+'">'+fr(o[0],o[1])+'</button>'}).join("")+'</div></div>');
    var lim=lv===1?12:lv===2?10:8;tl=lim;var bar=$("#g2t",host);
    timer=setInterval(function(){tl-=.1;bar.style.width=Math.max(0,tl/lim*100)+"%";if(tl<=0){clearInterval(timer);lives--;combo=0;beep(160,.3);setTimeout(next,500)}},100);
    $$(".g2opts button",host).forEach(function(b){b.addEventListener("click",function(){clearInterval(timer);var o=Q.opts[+b.dataset.i],ok=o[0]===Q.k&&o[1]===Q.n;
      $$(".g2opts button",host).forEach(function(x){x.disabled=true;var oo=Q.opts[+x.dataset.i];if(oo[0]===Q.k&&oo[1]===Q.n)x.classList.add("r")});
      if(ok){combo++;var add=10+Math.round(tl)+(combo>1?combo*2:0);score+=add;total++;beep(660,.12);setTimeout(function(){beep(880,.15)},110);if(combo>1){var c=$("#g2c",host);c.textContent="Kombo x"+combo;c.classList.add("on")}}
      else{b.classList.add("x");lives--;combo=0;beep(180,.3);if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}}
      setTimeout(next,ok?650:1100)})})}
  function lvl(){confetti();beep(523,.12);setTimeout(function(){beep(784,.2)},130);frame('<div class="g2body" style="align-items:center;justify-content:center;text-align:center"><span class="stars">★★★</span><h4 style="font-family:var(--f-display);font-weight:400;font-size:2.2rem">Level '+lv+' selesai!</h4><p>Level berikutnya: petak sawah lebih banyak, waktu lebih sedikit.</p><button class="btn" type="button" id="g2n" style="background:#3D6B4F;border-color:#3D6B4F">Lanjut level '+(lv+1)+'</button></div>');
    $("#g2n",host).addEventListener("click",function(){lv++;q=0;next()})}
  function end(win){var st=win?(lives===3?3:lives===2?2:1):(total>=6?1:0);if(win)confetti();
    frame('<div class="g2body" style="align-items:center;justify-content:center;text-align:center"><span class="stars">'+"★".repeat(st)+'<span style="opacity:.25">'+"★".repeat(3-st)+'</span></span><h4 style="font-family:var(--f-display);font-weight:400;font-size:2.2rem">'+(win?"Sawah Pak Tani selesai dipanen!":"Nyawa habis. Ayo coba lagi!")+'</h4><p>Skor <b>'+score+'</b> · '+total+' jawaban benar</p><button class="btn" type="button" id="g2r" style="background:#3D6B4F;border-color:#3D6B4F">Main lagi</button></div>');
    $("#g2r",host).addEventListener("click",start)}
  start()})();

/* ---------- Bab 5: perakit game ---------- */
var MEK=[["Kuis berwaktu","Jawab cepat, skor dan kombo"],["Seret & cocokkan","Pasangkan gambar dengan jawaban"],["Petualangan bercabang","Pilihan menentukan cerita"],["Tebak gambar","Gambar terbuka sedikit-sedikit"],["Memori kartu","Balik kartu, cari pasangannya"],["Susun urutan","Urutkan langkah atau peristiwa"],["Ruang teka-teki","Pecahkan kode untuk keluar"],["Tangkap jatuh","Tangkap jawaban benar yang jatuh"]];
(function(){var m=$("#mek");m.innerHTML=MEK.map(function(x,i){return '<button type="button" aria-pressed="'+(i===0)+'"><b>'+x[0]+'</b><span>'+x[1]+'</span></button>'}).join("");var bs=$$("button",m),mi=0;
  fillGaya("#gGaya");
  function u(){var v=function(s){return $(s).value.trim()};var lines=["PERAN","Kamu adalah Divisi Pengembang Interaktif di kantor produksi konten pembelajaran.","","TUGAS","Buat permainan "+MEK[mi][0].toLowerCase()+" ("+MEK[mi][1].toLowerCase()+") dalam SATU berkas HTML yang langsung berjalan di ponsel tanpa koneksi internet.","","Materi: "+v("#gMapel")+", untuk "+v("#gKelas")+".","Cerita/misi: "+v("#gTema")+". Tampilkan misi di layar judul.","Gaya visual: "+gayaDari($("#gGaya").value)+".","","KETENTUAN WAJIB","- Layar judul dengan tombol Mulai yang besar","- Umpan balik langsung setiap jawaban: warna dan penjelasan satu kalimat"];
    if($("#gLevel").checked)lines.push("- 3 level, makin sulit, ada waktu dan 3 nyawa");
    lines.push("- Skor, bintang 1–3, dan layar akhir yang rapi untuk ditangkap layar");
    if($("#gSuara").checked)lines.push("- Efek suara sederhana (dibuat dengan kode, tanpa berkas), dengan tombol untuk mematikan suara");
    if($("#gGuru").checked)lines.push("- Mode Guru (PIN 1234) untuk mengganti soal melalui kotak teks, format: soal | jawaban benar | salah1 | salah2");
    lines.push("- Tombol minimal 48px, huruf besar, tanpa perlu menggulir saat bermain","","Isi dengan 12 soal yang benar dan sesuai jenjang. Gambar dibuat dengan SVG atau CSS, tanpa gambar dari internet.","Setelah selesai, jelaskan cara penggunaannya dalam 3 kalimat, lalu serahkan kepada Kendali Mutu untuk diuji.");
    $("#gOut").textContent=lines.join("\n")}
  bs.forEach(function(b,i){b.addEventListener("click",function(){mi=i;pressGroup(bs,i);u()})});
  ["#gMapel","#gKelas","#gTema","#gGaya","#gSuara","#gGuru","#gLevel"].forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});document.addEventListener("kg",u);u()})();

cards("#polish",[
 ["Tampilan","Ubah tampilan permainan mengikuti gambar referensi terlampir dan kartu gaya berikut: [tempel kartu gaya]. Isi soal dan cara bermain jangan diubah."],
 ["Layar judul","Tambahkan layar judul: nama permainan berukuran besar, misi dalam satu kalimat, tombol Mulai yang besar, dan ilustrasi kecil sesuai gaya."],
 ["Umpan balik","Setiap jawaban benar: tombol menjadi hijau, bunyi \"ting\", dan angka skor bertambah dengan animasi. Jawaban salah: tombol merah, layar bergetar ringan, lalu tampilkan penjelasan satu kalimat."],
 ["Penghargaan","Di akhir setiap level, tampilkan 1–3 bintang dan lencana dengan nama peserta didik. Buat layar akhir yang rapi untuk ditangkap layar."],
 ["Ponsel peserta didik","Pastikan nyaman di ponsel berlayar kecil dan ponsel lama: tombol minimal 48px, huruf besar, tanpa menggulir, tetap berjalan tanpa internet."],
 ["Uji Kendali Mutu","Berperanlah sebagai Divisi Kendali Mutu. Mainkan permainan ini dalam pikiran sebagai peserta didik [kelas 3]. Apakah ada soal yang kuncinya salah, ambigu, atau terlalu sulit? Sebutkan terlebih dahulu, jangan langsung diubah."]
],function(s,i){return '<article class="card"><span class="sub">Poles '+(i+1)+'</span><h4>'+s[0]+'</h4><pre class="prompt" style="max-height:12rem;font-size:.8rem">'+esc(s[1])+'</pre><div class="row"><button class="btn s" type="button" data-copy>Salin</button></div></article>'});

/* =================================================================
   BAB 6: ABSEN PETUALANG
   ================================================================= */
var AVC=[["#F2C14E","#3D3A33"],["#8FB0CF","#5A4632"],["#E79AB4","#2B2420"],["#93AE74","#7A4A2E"],["#C4573E","#1C1B18"],["#C9B6E4","#5A4632"]];
function av(i){var c=AVC[i%6],hat=["",'<path d="M14 30 L40 12 L66 30 Z" fill="#E0C27A"/>','<rect x="20" y="16" width="40" height="10" rx="5" fill="'+c[0]+'"/>','<path d="M18 34 C16 14 64 14 62 34 C56 22 24 22 18 34 Z" fill="'+c[1]+'"/>','<circle cx="40" cy="14" r="8" fill="'+c[0]+'"/>','<path d="M20 30 C20 18 60 18 60 30 Z" fill="'+c[1]+'"/>'][i%6];
  return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="'+c[0]+'" opacity=".35"/><path d="M14 80 C14 60 26 52 40 52 C54 52 66 60 66 80 Z" fill="'+c[0]+'"/><circle cx="40" cy="38" r="18" fill="#E8B48F"/><path d="M22 34 C22 18 58 18 58 34 C52 26 28 26 22 34 Z" fill="'+c[1]+'"/>'+hat+'<circle cx="34" cy="40" r="2.2" fill="#2A2420"/><circle cx="46" cy="40" r="2.2" fill="#2A2420"/><path d="M35 46 q5 4 10 0" stroke="#8A3A3A" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'}
var FEEL=[["Semangat","#F2C14E"],["Biasa","#8FB0CF"],["Ngantuk","#B3CABF"],["Sedih","#E79AB4"]];
var WQ=[["Daun hijau karena ada zat…",["Klorofil","Garam","Pasir"],0],["1/2 dari 10 kelereng adalah…",["2","5","8"],1],["Ibu kota provinsi Sulawesi Selatan…",["Kendari","Palu","Makassar"],2],["Hewan yang bernapas dengan insang…",["Ikan","Ayam","Kucing"],0]];
(function(){var host=$("#ab");var data=store.get("absen",null);
  if(!data){data=[{n:"Rani",a:0,f:0,s:3,ok:1,t:"07.02",demo:1},{n:"Bayu",a:1,f:1,s:5,ok:1,t:"07.04",demo:1},{n:"Sinta",a:2,f:2,s:1,ok:0,t:"07.05",demo:1}]}
  var hist=store.get("absenHist",{}),ai=0,fi=0,qi=new Date().getDate()%WQ.length,qa=-1,teacher=false;
  function now(){var d=new Date();return ("0"+d.getHours()).slice(-2)+"."+("0"+d.getMinutes()).slice(-2)}
  function draw(){var Q=WQ[qi];
    host.innerHTML='<div class="abh"><b>Absen Petualang · Kelas 5</b><span style="display:flex;gap:8px"><button type="button" class="ubtn2" id="abT">'+(teacher?"Tutup mode guru":"Mode guru")+'</button></span></div><div class="abb">'+
    (teacher?rekap():'<div class="abf"><label>Nama panggilan<input type="text" id="abN" maxlength="16" placeholder="Contoh: Dimas" autocomplete="off"></label>'+
      '<div><div style="font-size:.82rem;font-weight:600;margin-bottom:6px">Pilih avatarmu</div><div class="avs">'+AVC.map(function(_,i){return '<button type="button" aria-pressed="'+(i===ai)+'" aria-label="Avatar '+(i+1)+'" data-a="'+i+'">'+av(i)+'</button>'}).join("")+'</div></div>'+
      '<div><div style="font-size:.82rem;font-weight:600;margin-bottom:6px">Perasaanmu pagi ini</div><div class="feel">'+FEEL.map(function(f,i){return '<button type="button" aria-pressed="'+(i===fi)+'" data-f="'+i+'"><i style="background:'+f[1]+'"></i>'+f[0]+'</button>'}).join("")+'</div></div>'+
      '<div class="abq"><b>Pemanasan: '+esc(Q[0])+'</b><div class="row">'+Q[1].map(function(o,i){return '<button type="button" aria-pressed="'+(i===qa)+'" data-q="'+i+'">'+esc(o)+'</button>'}).join("")+'</div></div>'+
      '<button type="button" class="abgo" id="abGo">Hadir!</button><div id="abBadge"></div></div>')+
    '<div class="wall"><div class="wt"><span>Dinding kelas hari ini</span><span>'+data.length+' hadir</span></div><div class="tiles">'+data.map(function(d){return '<div class="tile">'+av(d.a)+'<span>'+esc(d.n)+'</span><span class="st">'+"★".repeat(Math.min(d.s,5))+'</span></div>'}).join("")+'</div></div></div>';
    $("#abT").addEventListener("click",function(){teacher=!teacher;draw()});
    if(teacher){var dl=$("#abCsv");dl&&dl.addEventListener("click",csv);var cl=$("#abClr");cl&&cl.addEventListener("click",function(){data=[];hist={};store.set("absen",data);store.set("absenHist",hist);draw();toast("Dinding dikosongkan")});return}
    $$(".avs button",host).forEach(function(b){b.addEventListener("click",function(){ai=+b.dataset.a;pressGroup($$(".avs button",host),ai)})});
    $$(".feel button",host).forEach(function(b){b.addEventListener("click",function(){fi=+b.dataset.f;pressGroup($$(".feel button",host),fi)})});
    $$(".abq button",host).forEach(function(b){b.addEventListener("click",function(){qa=+b.dataset.q;pressGroup($$(".abq button",host),qa)})});
    $("#abGo").addEventListener("click",function(){var n=$("#abN").value.trim();if(!n){toast("Tulis nama panggilan dulu ya");$("#abN").focus();return}if(qa<0){toast("Jawab soal pemanasannya dulu");return}
      var key=n.toLowerCase(),s=(hist[key]||0)+1;hist[key]=s;var ok=qa===Q[2]?1:0;
      data=data.filter(function(d){return d.n.toLowerCase()!==key});data.push({n:n,a:ai,f:fi,s:s,ok:ok,t:now()});store.set("absen",data);store.set("absenHist",hist);qa=-1;draw();
      $("#abBadge").innerHTML='<div class="badge"><span class="bn">'+s+'</span><span>Hai '+esc(n)+'! '+(s>1?"Kamu sudah hadir "+s+" kali beruntun.":"Selamat datang di petualangan!")+(ok?" Jawaban pemanasanmu benar ⭐":" Jawaban pemanasan dibahas di kelas ya.")+'</span></div>'})}
  function rekap(){var cnt=FEEL.map(function(_,i){return data.filter(function(d){return d.f===i}).length}),tot=data.length||1,ok=data.filter(function(d){return d.ok}).length;
    return '<div class="abf"><b style="font-family:var(--f-display);font-weight:400;font-size:1.6rem">Rekap untuk guru</b><div class="moodbar">'+cnt.map(function(c,i){return '<i style="width:'+(c/tot*100)+'%;background:'+FEEL[i][1]+'"></i>'}).join("")+'</div>'+
      '<div style="font-size:.85rem">'+FEEL.map(function(f,i){return f[0]+": <b>"+cnt[i]+"</b>"}).join(" · ")+'</div><div style="font-size:.85rem">Pemanasan benar: <b>'+ok+'</b> dari '+data.length+'</div>'+
      '<div style="font-size:.85rem;opacity:.85">Yang memilih “Sedih”: '+(data.filter(function(d){return d.f===3}).map(function(d){return esc(d.n)}).join(", ")||"tidak ada")+'. Sapa mereka terlebih dahulu.</div>'+
      '<div class="row"><button type="button" class="abgo" id="abCsv" style="padding:9px 16px;font-size:.9rem">Unduh rekap CSV</button><button type="button" class="ubtn2" id="abClr">Kosongkan dinding</button></div></div>'}
  function csv(){var rows=[["nama","jam","perasaan","pemanasan_benar","hadir_beruntun"]].concat(data.map(function(d){return [d.n,d.t,FEEL[d.f][0],d.ok?"ya":"tidak",d.s]}));
    var b=new Blob([rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(",")}).join("\n")],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="rekap-absen.csv";document.body.appendChild(a);a.click();a.remove()}
  draw()})();

var ABI=[["Absen Petualang","Peserta didik memilih avatar, mengisi perasaan, menjawab soal pemanasan, lalu tampil di dinding kelas. Ada bintang untuk kehadiran beruntun.","Peserta didik merasa diperhatikan setiap pagi."],
 ["Absen Misi Harian","Setelah absen, peserta didik menerima kartu misi kecil secara acak, misalnya “sapa teman yang jarang kamu ajak bicara”.","Membangun iklim kelas, bukan sekadar mencatat kehadiran."],
 ["Absen Mood Meter","Peserta didik memilih warna perasaannya. Pendidik segera mengetahui siapa yang perlu didampingi hari itu.","Pemeriksaan kesejahteraan dalam 30 detik."],
 ["Absen Tiket Masuk","Kehadiran dicatat dengan menjawab satu soal materi kemarin.","Sekaligus asesmen diagnostik singkat."],
 ["Absen Sawah Kelas","Setiap kehadiran menanam satu petak. Sawah kelas makin menguning menjelang akhir semester.","Tujuan bersama; seluruh kelas ikut menjaga kehadiran."],
 ["Absen Roda Giliran","Setelah semua hadir, roda acak memilih 3 peserta didik untuk bercerita selama 1 menit.","Melatih keberanian berbicara secara adil."],
 ["Absen QR dan Formulir","Peserta didik memindai QR di pintu dan mengisi 3 pertanyaan. Rekap otomatis di Google Sheets.","Sesuai untuk kelas atas, SMP, dan SMA yang memiliki ponsel."],
 ["Absen Tebak Gambar","Setiap pagi tersedia satu gambar teka-teki buatan AI. Peserta didik absen sambil menuliskan tebakannya.","Membangkitkan rasa ingin tahu sebelum materi dimulai."]];
cards("#abIdeas",ABI,function(s,i){return '<article class="card"><span class="sub">Ide '+(i+1)+'</span><h4>'+s[0]+'</h4><p class="ui small">'+esc(s[1])+'</p><p class="ui small"><b>Manfaat:</b> '+esc(s[2])+'</p></article>'});
(function(){$("#aIde").innerHTML=ABI.map(function(s,i){return '<option value="'+i+'">'+s[0]+'</option>'}).join("");fillGaya("#aGaya2");
  function u(){var a=ABI[+$("#aIde").value],sheet=/Sheets/.test($("#aData").value);
    $("#aOut").textContent="PERAN\nKamu adalah Divisi Pengembang Interaktif yang memahami kebutuhan peserta didik. Buat \""+a[0]+"\" untuk "+$("#aKelas").value.trim()+".\n\nKONSEP\n"+a[1]+"\n\nBENTUK\n"+(sheet?"Daftar pertanyaan untuk Google Form (nama panggilan, pilihan perasaan, satu soal pemanasan), beserta rumus Google Sheets untuk rekap per hari dan per peserta didik. Jelaskan langkahnya secara bertahap karena saya belum terbiasa dengan rumus.":"SATU berkas HTML yang berjalan di ponsel atau laptop pendidik tanpa internet. Data disimpan di perangkat (localStorage). Sediakan Mode Guru untuk melihat rekap dan tombol unduh CSV.")+
    "\n\nKETENTUAN WAJIB\n- Satu peserta didik selesai absen dalam waktu kurang dari 1 menit\n- Tampilan: "+gayaDari($("#aGaya2").value)+"\n- Tombol dan tulisan besar, nyaman digunakan anak\n- Penghargaan kecil: bintang, lencana, atau ucapan yang bervariasi\n- Data perasaan hanya dapat dilihat pendidik\n- Hanya menggunakan nama panggilan, tanpa data pribadi lain\n\nSertakan 20 soal pemanasan untuk satu bulan yang sesuai jenjangnya."}
  ["#aIde","#aKelas","#aData","#aGaya2"].forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});document.addEventListener("kg",u);u()})();

/* ---------- Bab 7: ekspor ---------- */
var DEST=[["WhatsApp",[16,9],{Rasio:"16:9 atau 9:16",Resolusi:"720p cukup",Format:"MP4 (H.264)",Durasi:"Pendek, < 3 menit"},"WhatsApp memampatkan video yang dikirim biasa. Untuk kualitas asli, kirim sebagai Dokumen. Untuk orang tua, 720p sudah memadai dan lebih hemat kuota."],
 ["YouTube",[16,9],{Rasio:"16:9",Resolusi:"1080p",Format:"MP4 + SRT",Sampul:"1280×720"},"Unggah sebagai Tidak Publik (unlisted) apabila hanya untuk kelas. Tambahkan penanda bab di deskripsi (0:00 Pemantik, 0:20 Penjelasan, dan seterusnya)."],
 ["Proyektor",[16,9],{Rasio:"16:9",Resolusi:"1080p atau 720p",Format:"MP4 offline",Teks:"Besar, kontras"},"Jangan bergantung pada internet di kelas. Simpan berkas di laptop dan flashdisk, lalu uji putar sebelum jam pelajaran."],
 ["Reels/Status",[9,16],{Rasio:"9:16",Resolusi:"1080×1920",Format:"MP4",Durasi:"< 1 menit"},"Jauhkan teks dari tepi atas dan bawah karena tertutup tombol aplikasi. Kalimat pertama harus langsung menarik perhatian."],
 ["Classroom/Drive",[4,3],{Video:"MP4 1080p",Game:"Tautan hosting",Dokumen:"PDF",Rekap:"CSV/Sheets"},"Berkas permainan HTML tidak dapat dimainkan langsung dari Drive. Unggah ke layanan hosting terlebih dahulu, lalu bagikan tautannya."],
 ["Cetak",[3,4],{Ukuran:"A4",Format:"PDF",Gambar:"300 dpi",Warna:"Sedikit lebih terang"},"Hasil cetak biasanya lebih gelap daripada layar. Cetak satu lembar uji terlebih dahulu."]];
(function(){var d=$("#dest");d.innerHTML=DEST.map(function(x,i){var w=x[1][0]>x[1][1]?28:Math.round(28*x[1][0]/x[1][1]),h=x[1][0]>x[1][1]?Math.round(28*x[1][1]/x[1][0]):28;return '<button type="button" aria-pressed="false"><span class="ar" style="width:'+w+'px;height:'+h+'px"></span>'+x[0]+'</button>'}).join("");
  var bs=$$("button",d);function sh(i){pressGroup(bs,i);var x=DEST[i];$("#spec").innerHTML=Object.keys(x[2]).map(function(k){return '<div><span>'+k+'</span><b>'+esc(x[2][k])+'</b></div>'}).join("");$("#specTip").innerHTML='<span class="sub">Tips '+esc(x[0])+'</span><p class="ui small">'+esc(x[3])+'</p>'}
  bs.forEach(function(b,i){b.addEventListener("click",function(){sh(i)})});sh(0)})();

/* ---------- Bab 8: arsip ---------- */
$("#tree").innerHTML='<span class="d">Studio-Guru_2026-2027/</span>\n├─ <span class="d">_Kartu-Gaya/</span>           <span class="c">kartu gaya + referensi per gaya</span>\n├─ _Bank-Prompt-Saya          <span class="c">prompt yang terbukti berhasil</span>\n└─ <span class="d">Kls4_IPAS/</span>\n   └─ <span class="d">2026-12_Daun-Hijau_Video/</span>\n      ├─ <span class="d">01_referensi/</span>      <span class="c">screenshot Pinterest, Behance</span>\n      ├─ <span class="d">02_naskah-prompt/</span>  <span class="c">naskah, storyboard, prompt</span>\n      ├─ <span class="d">03_aset/</span>          <span class="c">gambar AI, suara, musik</span>\n      ├─ <span class="d">04_proyek/</span>        <span class="c">file mentah CapCut/Canva</span>\n      ├─ <span class="d">05_final/</span>         <span class="c">MP4, SRT, sampul</span>\n      └─ catatan.txt        <span class="c">alat, tanggal, yang perlu diperbaiki</span>';
(function(){var ids=["#nTgl","#nKls","#nMp","#nTp","#nJn","#nVr"];function cl(s){return s.trim().replace(/\s+/g,"-").replace(/[^A-Za-z0-9\-]/g,"")}
  function u(){var v=ids.map(function(s){return cl($(s).value)}).filter(Boolean);var ext={Video:".mp4",Game:".html",Absen:".html",Naskah:".docx",Prompt:".txt",Referensi:".png",Gambar:".png"}[$("#nJn").value];$("#nOut").textContent=v.join("_")+ext}
  ids.forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});u()})();

/* ---------- Bab 9: jurus pro ---------- */
cards("#pro",[
 ["SOP tersimpan","Simpan instruksi tetap setiap divisi: Claude (Proyek dan Skill), Gemini (Skills, pengganti Gems sejak November 2026), ChatGPT (Proyek atau GPT). Kartu gaya dan aturan kelas cukup ditempel sekali.",true],
 ["Satu tahap, satu pesan","Brief → rencana kerja → naskah → papan cerita → aset → kuis. Periksa setiap keluaran sebelum lanjut ke tahap berikutnya."],
 ["Produksi borongan","Kerjakan pekerjaan sejenis sekaligus: empat naskah dalam satu sesi, lalu seluruh visual, lalu seluruh rekaman suara."],
 ["Templat kantor","Simpan proyek pertama yang berhasil sebagai templat: pembuka, penutup, label bawah, palet warna, dan format brief."],
 ["Gerbang mutu","Kendali Mutu menilai dengan rubrik tertulis dan memutuskan LOLOS atau DIKEMBALIKAN, lengkap dengan divisi yang harus memperbaiki."],
 ["Uji coba terbatas","Sebelum digunakan satu kelas, uji kepada 2–3 peserta didik dan amati reaksi mereka."],
 ["Kantor bersama KKG/MGMP","Bagi peran divisi antaranggota KKG/MGMP dengan folder bersama yang mengikuti struktur paket produksi."],
 ["Catat waktu dan kuota","Catat durasi dan kuota setiap produksi. Data ini menunjukkan tahap yang perlu dibuatkan templat atau dialihkan ke model ringan."]
],function(s,i){return '<article class="card"><span class="num">'+(i+1)+'</span><h4>'+s[0]+'</h4><p class="ui small">'+esc(s[1])+'</p>'+(s[2]?'<span class="tag v">dicek 10 Des 2026</span>':"")+'</article>'});

/* ---------- Bab 10: rubrik ---------- */
(function(){var R=["Isi benar dan sesuai jenjang","Gaya konsisten dengan kartu gaya","Jelas dan nyaman dilihat di ponsel","Mengaktifkan peserta didik (bertanya, bermain, memilih)","Lolos gerbang Kendali Mutu dan diekspor dengan format tepat","Tersimpan sebagai paket produksi"],sc=store.get("rub",[0,0,0,0,0,0]);
  var h=$("#rub");h.innerHTML=R.map(function(r,i){return '<div class="ri"><span>'+esc(r)+'</span><span class="sc3">'+[1,2,3].map(function(n){return '<button type="button" aria-pressed="'+(sc[i]===n)+'" data-r="'+i+'" data-n="'+n+'">'+n+'</button>'}).join("")+'</span></div>'}).join("");
  function u(){var t=sc.reduce(function(a,b){return a+b},0),done=sc.every(function(x){return x>0});var o=$("#rubOut");o.className="fb "+(t>=15?"ok":"");
    o.innerHTML='<span class="big-num">'+t+'/18</span><strong>'+(!done?"Isi seluruh baris terlebih dahulu.":t>=16?"Sangat baik, sudah mencapai tingkat 4. Layak dipresentasikan.":t>=12?"Baik. Pilih baris bernilai 1 atau 2 dan perbaiki satu per satu.":"Masih perlu pengembangan. Ulangi alur produksi mulai dari brief.")+'</strong>'}
  h.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var i=+b.dataset.r;sc[i]=+b.dataset.n;store.set("rub",sc);pressGroup($$('button[data-r="'+i+'"]',h),sc[i]-1);u()});u()})();

/* =================================================================
   Bab 10: kursus mini (pemutar contoh + perakit)
   ================================================================= */
(function(){
  var box=$("#mc");if(!box)return;
  function bar(a,b,n){var s="";for(var i=0;i<n;i++)s+='<rect x="'+(10+i*(220/n))+'" y="20" width="'+(220/n-4)+'" height="44" rx="4" fill="'+(i<a?"#F2C14E":"#FFF6E4")+'" stroke="#1C1B18" stroke-width="2"/>';return s}
  function pie(n,k){var s='<svg viewBox="0 0 240 84" aria-hidden="true">'+bar(k,0,n)+'</svg>';return s}
  var L=[
    {t:"Kue yang dibagi",v:'<svg viewBox="0 0 240 84" aria-hidden="true">'+bar(1,0,2)+'</svg>',x:"Satu kue dibagi 2 sama besar. Ambil 1 bagian, itu artinya 1/2. Angka bawah = berapa potong semuanya, angka atas = berapa yang diambil.",q:[["Kue dibagi 4 sama besar, diambil 1. Pecahannya…",["1/4","4/1","1/3"],0],["Angka bawah pada pecahan menunjukkan…",["yang diambil","banyak potongan semuanya","sisa kue"],1]]},
    {t:"Potong lagi, tetap sama",v:'<svg viewBox="0 0 240 84" aria-hidden="true">'+bar(2,0,4)+'</svg>',x:"Kue 1/2 tadi kalau tiap potongnya dibelah dua, jadi 2 potong dari 4. Banyaknya kue yang dimakan tetap sama. Jadi 1/2 = 2/4. Inilah pecahan senilai.",q:[["1/2 senilai dengan…",["2/4","2/3","1/4"],0],["Kalau potongannya dibelah lagi, banyak kuenya…",["bertambah","berkurang","tetap sama"],2]]},
    {t:"Jurus kali sama",v:pie(6,2),x:"Cara cepat: kalikan angka atas dan bawah dengan angka yang sama. 1/3 × 2/2 = 2/6. Mau dibagi dengan angka yang sama juga boleh.",q:[["1/3 senilai dengan…",["2/6","2/3","3/6"],0],["3/6 kalau disederhanakan jadi…",["1/3","1/2","3/2"],1]]},
    {t:"Tantangan kecil",v:pie(8,6),x:"Lihat gambar: 6 dari 8 potong diwarnai. Coba cari pecahan senilai yang paling sederhana.",q:[["6/8 paling sederhana adalah…",["3/4","2/3","6/4"],0],["Mana yang BUKAN senilai dengan 3/4?",["6/8","9/12","4/5"],2]]}
  ];
  var done=JSON.parse(localStorage.getItem("mc_done")||"0"),cur=Math.min(done,L.length-1);
  function render(){
    var l=L[cur];
    box.innerHTML='<div class="mc-side"><div class="mc-prog"><i style="width:'+(done/L.length*100)+'%"></i></div><span class="ui small muted">'+done+' dari '+L.length+' selesai</span>'+
      L.map(function(x,i){var st=i<done?"dn":(i===done?"op":"lk");return '<button type="button" class="mc-it '+st+(i===cur?" on":"")+'" data-i="'+i+'"'+(st==="lk"?" disabled":"")+'><b>'+(i<done?"✓":(st==="lk"?"🔒":i+1))+'</b><span>'+esc(x.t)+'</span></button>'}).join("")+
      (done>=L.length?'<div class="mc-badge">🏅 Lencana Pecahan Senilai</div>':'')+'<button type="button" class="btn o s" data-mcreset>Ulang dari awal</button></div>'+
      '<div class="mc-main"><span class="sub">Potongan '+(cur+1)+'</span><h4>'+esc(l.t)+'</h4><div class="mc-vis">'+l.v+'</div><p>'+esc(l.x)+'</p>'+
      l.q.map(function(q,qi){return '<div class="mc-q" data-q="'+qi+'"><p><b>'+(qi+1)+'.</b> '+esc(q[0])+'</p><div class="row">'+q[1].map(function(o,oi){return '<button type="button" class="btn o s" data-o="'+oi+'">'+esc(o)+'</button>'}).join("")+'</div><p class="mc-fb ui small"></p></div>'}).join("")+'</div>';
  }
  box.addEventListener("click",function(e){
    var it=e.target.closest(".mc-it");if(it&&!it.disabled){cur=+it.dataset.i;render();return}
    if(e.target.closest("[data-mcreset]")){done=0;cur=0;localStorage.setItem("mc_done","0");render();return}
    var o=e.target.closest("[data-o]");if(!o)return;var qd=o.closest(".mc-q"),q=L[cur].q[+qd.dataset.q],ok=+o.dataset.o===q[2],fb=$(".mc-fb",qd);
    $$("[data-o]",qd).forEach(function(b){b.classList.remove("ok","no")});o.classList.add(ok?"ok":"no");qd.dataset.ok=ok?"1":"";
    fb.textContent=ok?"Benar!":"Belum tepat. Perhatikan kembali gambarnya, lalu coba pilihan lain.";
    if($$(".mc-q",box).every(function(x){return x.dataset.ok==="1"})&&cur===done){done++;localStorage.setItem("mc_done",String(done));
      setTimeout(function(){if(done<L.length)cur=done;render();if(done>=L.length)toast("Kursus selesai. Lencana diperoleh!")},900)}
  });
  render();
  fillGaya("#cGaya");
  function u(){var b=$("#cBentuk").value,n=$("#cJml").value,t=$("#cTopik").value.trim(),k=$("#cKelas").value.trim();
    var bentuk={html:"SATU berkas HTML yang nyaman dibuka di ponsel tanpa login dan tetap berjalan tanpa internet setelah terbuka. Potongan berikutnya terkunci sampai 2 soal pada potongan sebelumnya dijawab benar. Kemajuan disimpan di perangkat (localStorage). Di akhir muncul lencana dengan nama panggilan peserta didik.",
      kelas:"Bahan untuk Google Classroom: setiap potongan menjadi satu Materi (judul, teks pengantar, tautan video yang akan saya siapkan) dan satu Tugas Kuis berisi 2 soal. Sertakan pengumuman pembuka untuk peserta didik.",
      form:"Google Form berbagian: satu bagian per potongan, berisi penjelasan singkat dan 2 soal pilihan ganda dengan kunci dan nilai. Aktifkan mode kuis. Jelaskan langkah pembuatannya secara bertahap."}[b];
    $("#cOut").textContent="BRIEF UNTUK KOORDINATOR KANTOR PRODUKSI\nProduk: kursus mikro tentang \""+t+"\" untuk "+k+".\n\nALUR KERJA (berhenti dan minta persetujuan saya di setiap tanda ■)\n1. Riset dan Kurikulum: rumuskan satu tujuan pembelajaran dalam satu kalimat dan daftar konsep kunci beserta rujukannya ■\n2. Penulis Naskah: susun "+n+" potongan, masing-masing 3–5 menit, urut dari yang paling mudah. Setiap potongan berisi penjelasan singkat dengan contoh dari kehidupan di desa dan 2 soal cek pemahaman. Jika peserta didik salah, berikan petunjuk, bukan jawaban ■\n3. Desain Visual: satu ilustrasi atau diagram per potongan dengan gaya: "+gayaDari($("#cGaya").value)+"\n4. Pengembang Interaktif: rakit dalam bentuk berikut:\n"+bentuk+"\n5. Editor Bahasa: periksa ejaan dan keterbacaan sesuai usia\n6. Kendali Mutu: periksa kunci jawaban, kejelasan, dan kenyamanan di ponsel. Putuskan LOLOS atau DIKEMBALIKAN ■\n7. Arsip dan Distribusi: beri nama berkas sesuai pola paket produksi dan siapkan pesan pengantar untuk peserta didik (jangan dikirim)\n\nTutup kursus dengan tugas yang menghasilkan karya peserta didik sendiri. Tulisan dan tombol besar, nyaman digunakan anak.\n\nSebelum mulai, ajukan maksimal 2 pertanyaan yang belum jelas."}
  ["#cTopik","#cKelas","#cJml","#cGaya","#cBentuk"].forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});document.addEventListener("kg",u);u();
})();

/* =================================================================
   Bab 11: plugin & konektor per aplikasi
   ================================================================= */
cards("#plugTools",[
  ["Claude",[["Konektor","Gmail, Google Calendar, dan Drive dapat disambungkan, termasuk pada akun gratis (periksa ulang)."],["Plugin dan Cowork","Plugin memaketkan skill, konektor, dan perintah. Cowork pada aplikasi desktop menjalankan subagen dan tugas terjadwal; periksa ketersediaan per paket."],["Instruksi tetap","Proyek (akun gratis hingga 5) dan Skill (semua paket, memerlukan eksekusi kode)."]]],
  ["Gemini",[["Konektor","Aplikasi terhubung Google: Gmail, Drive, Kalender, YouTube, Maps. Ketik @ lalu pilih aplikasinya (periksa ketersediaan di akun pribadi)."],["Jadwal","Tindakan terjadwal untuk pengingat rutin."],["Instruksi tetap","Skills, menggantikan Gems pribadi mulai November 2026; terbuka untuk pengguna gratis berusia 18 tahun ke atas."]]],
  ["ChatGPT",[["Konektor","Disebut Apps. Gmail dan Google Calendar tersedia; ketersediaan pada akun gratis perlu diperiksa ulang."],["Jadwal","Tugas terjadwal, dibuka untuk akun gratis sejak Agustus 2026."],["Instruksi tetap","GPT dan Proyek."]]],
  ["Meta AI",[["Konektor","Belum tersambung ke Gmail atau Drive."],["Kekuatan","Langsung di WhatsApp, sesuai untuk pertanyaan cepat dan pembuatan gambar."],["Instruksi tetap","Belum tersedia (periksa ulang)."]]]
],function(t){return '<div class="tlc"><h4>'+t[0]+'</h4><div class="k">'+t[1].map(function(r){return "<span>"+esc(r[0])+"</span><span>"+esc(r[1])+"</span>"}).join("")+'</div></div>'});

/* =================================================================
   Bab 12: meteran jatah + ingatan percakapan
   ================================================================= */
(function(){
  var g=$("#gauge");if(!g)return;
  var K=[["Tanya jawab singkat, 20 kali",8,"💬"],["Menyusun naskah video",6,"📝"],["Mengunggah buku PDF tebal",14,"📚"],["Membuat 10 gambar",28,"🖼️"],["Mengulang gambar karena prompt kurang jelas, 10 kali",28,"🔁"],["Membuat video avatar 1 menit",45,"🎬"],["Percakapan sangat panjang, 150 pesan",18,"🧵"]];
  var on={};
  g.innerHTML='<div class="g-opts">'+K.map(function(k,i){return '<button type="button" class="g-op" data-k="'+i+'" aria-pressed="false"><span>'+k[2]+'</span>'+esc(k[0])+'</button>'}).join("")+'</div><div class="g-out"><div class="g-bar"><i></i></div><p class="g-lbl"></p><p class="ui small muted g-tip"></p></div>';
  function u(){var s=0,keys=Object.keys(on).filter(function(k){return on[k]});keys.forEach(function(k){s+=K[k][1]});var p=Math.min(s,100),i=$(".g-bar i",g);i.style.width=p+"%";i.style.background=s>100?"#B5473A":(s>60?"#D5A445":"#4E8A3A");
    $(".g-lbl",g).innerHTML="<b>"+(s>100?"Kuota habis sebelum pekerjaan selesai":(s>60?"Mendekati batas":(s?"Aman":"Belum ada kegiatan")))+"</b> · "+s+" dari 100 (ilustrasi)";
    $(".g-tip",g).textContent=on[4]?"Mengulang gambar paling boros. Matangkan kalimat gaya terlebih dahulu (Bab 3) agar berhasil sejak percobaan pertama.":(on[5]&&s>60?"Video adalah pekerjaan terberat. Selesaikan naskah di AI teks terlebih dahulu, baru masuk ke alat video.":(on[6]?"Percakapan panjang membuat AI lambat dan mulai melupakan detail awal. Minta catatan serah terima, lalu buka percakapan baru.":"Ketuk beberapa kegiatan untuk melihat pemakaian kuota."))}
  g.addEventListener("click",function(e){var b=e.target.closest(".g-op");if(!b)return;var k=b.dataset.k;on[k]=!on[k];b.setAttribute("aria-pressed",on[k]?"true":"false");u()});u();

  var m=$("#mem");
  m.innerHTML='<div class="mem-chat"></div><label class="f" for="memR">Panjang percakapan<input type="range" id="memR" min="4" max="40" value="6"></label><p class="ui small mem-st"></p>';
  var MS=["Kartu gaya: flat, kuning jagung, hijau daun","Kelas 4 SD, 28 peserta didik","Tokoh: Si Padi bercaping","Buat adegan 1","Revisi warna langit","Buat adegan 2","Tambah teks judul","Ganti latar sawah"];
  function r(){var n=+$("#memR").value,h="",op=Math.max(.15,1-Math.max(0,n-12)/20).toFixed(2);
    function bub(i){var t=i<MS.length?MS[i]:"Revisi kecil ke-"+(i-MS.length+1);return '<span style="opacity:'+(i<3?op:1)+'">'+esc(t)+'</span>'}
    if(n<=8){for(var i=0;i<n;i++)h+=bub(i)}else{for(var i=0;i<3;i++)h+=bub(i);h+='<em>··· '+(n-6)+' pesan lain ···</em>';for(var j=n-3;j<n;j++)h+=bub(j)}
    $(".mem-chat",m).innerHTML=h;
    $(".mem-st",m).innerHTML=n<13?"<b>Seluruh konteks masih diingat.</b> Kartu gaya di awal masih diterapkan.":(n<26?"<b>Mulai kabur.</b> Detail di awal, termasuk kartu gaya, mulai kurang diperhatikan.":"<b>Saatnya berpindah.</b> Minta catatan serah terima, lalu buka percakapan baru.")}
  $("#memR").addEventListener("input",r);r();
})();

/* ---------- Cek pemahaman ---------- */
var CEK={
 b3:[["Mengapa lembar karakter dilampirkan setiap kali meminta adegan baru?",["Agar tokoh tetap konsisten di setiap gambar","Agar gambar lebih cepat dibuat","Agar kuota bertambah"],0,"AI tidak mengingat wajah tokoh secara pasti; lampiran menjadi acuan visual."],["Langkah pertama saat meniru gaya dari referensi adalah…",["Langsung meminta gambar","Meminta AI menganalisis gaya menjadi kalimat gaya","Menyalin gambar referensi apa adanya"],1,"Analisis gaya menghasilkan kalimat gaya yang dapat digunakan kembali."]],
 b4:[["Dalam kantor produksi, padanan partner pengelola adalah…",["Koordinator Produksi","Editor Bahasa","Arsip dan Distribusi"],0,"Koordinator menerima brief, menyusun rencana, dan membagi tugas."],["Gerbang yang tidak boleh dilewati dalam alur kantor adalah…",["Desain Visual","Kendali Mutu","Riset"],1,"Tidak ada hasil yang sampai kepada pendidik sebelum lolos Kendali Mutu."],["Jika aplikasi yang dimiliki hanya versi gratis, tingkat implementasi yang paling realistis adalah…",["Kantor otomatis dengan subagen","Satu percakapan dengan peran bergiliran","Tidak dapat menggunakan kantor sama sekali"],1,"Tingkat 1 dapat dijalankan di semua aplikasi, termasuk akun gratis."]],
 b5:[["Tahap yang paling menentukan mutu video adalah…",["Praproduksi: analisis, riset, naskah, papan cerita","Pemilihan musik","Pemilihan transisi"],0,"Kesalahan yang ditemukan setelah penyuntingan jauh lebih mahal untuk diperbaiki."],["Naskah video 3 menit dengan tempo sedang berisi sekitar…",["100 kata","360–450 kata","1.000 kata"],1,"Tempo narasi sedang sekitar 120–150 kata per menit."],["Cara cepat menguji keterbacaan video adalah…",["Menonton di ponsel tanpa suara","Menonton di laptop dengan volume penuh","Langsung mengunggah ke YouTube"],0,"Jika tetap dapat dipahami tanpa suara, teks layar sudah tepat."]],
 b6:[["Satu potongan kursus mikro idealnya berdurasi…",["3–5 menit","20–30 menit","1 jam"],0,"Potongan pendek menjaga perhatian dan memudahkan pengulangan."],["Jika peserta didik menjawab salah, kursus mikro sebaiknya…",["Langsung menampilkan jawaban","Memberikan petunjuk","Mengunci kursus"],1,"Petunjuk mendorong peserta didik berpikir ulang."]],
 b10:[["Kebiasaan yang paling menghemat kuota pembuatan gambar adalah…",["Mengulang gambar berkali-kali","Mematangkan kalimat gaya sebelum meminta gambar","Membuka banyak percakapan baru"],1,"Prompt yang matang mengurangi pengulangan yang boros."],["Percakapan sudah sangat panjang dan AI mulai melupakan kartu gaya. Langkah yang tepat adalah…",["Meminta catatan serah terima, lalu membuka percakapan baru","Terus melanjutkan","Menghapus akun"],0,"Catatan serah terima membawa konteks penting ke percakapan baru."]]
};
(function(){$$("[data-cek]").forEach(function(root){var Q=CEK[root.dataset.cek];if(!Q)return;var ok={};
  root.innerHTML=Q.map(function(q,qi){return '<div class="ck-q" data-q="'+qi+'"><p>'+(qi+1)+'. '+esc(q[0])+'</p><div class="ck-o">'+q[1].map(function(o,oi){return '<button type="button" data-o="'+oi+'">'+esc(o)+'</button>'}).join("")+'</div><p class="ck-x" hidden></p></div>'}).join("")+'<span class="ck-s" aria-live="polite"></span>';
  root.addEventListener("click",function(e){var b=e.target.closest("[data-o]");if(!b)return;var box=b.closest(".ck-q"),qi=+box.dataset.q,q=Q[qi],g=+b.dataset.o===q[2];
    $$("button",box).forEach(function(x){x.classList.remove("ok","no")});b.classList.add(g?"ok":"no");var x=$(".ck-x",box);x.hidden=false;x.textContent=(g?"Benar. ":"Belum tepat. ")+q[3];if(g)ok[qi]=1;
    var n=Object.keys(ok).length;$(".ck-s",root).textContent=n===Q.length?"Seluruh soal terjawab benar. Silakan lanjut ke bab berikutnya.":n+" dari "+Q.length+" benar"})})})();

/* =================================================================
   SIMULASI APLIKASI (kursor bergerak)
   ================================================================= */
function chatScr(key,name,emptyTxt,extra){return '<div class="scr" data-scr="'+key+'"><div class="apptop"><span class="nm"><i></i>'+esc(name)+'</span>'+(extra||'<span class="ubtn" data-el="new">+ Percakapan baru</span>')+'</div><div class="msgs" data-el="msgs"><div class="empty" data-el="empty">'+esc(emptyTxt||"Apa yang ingin dibuat hari ini?")+'</div></div><div class="chips-ui" data-el="chips" hidden></div><div data-el="att" hidden style="padding:0 12px 8px"></div><div class="comp"><span class="uic" data-el="attach">+</span><div class="inp" data-el="input"><span class="ph">Tulis pesan…</span></div><span class="uic send" data-el="send">↑</span></div></div>'}
var CUR='<svg class="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 L4 19 L8.6 14.6 L11.6 21.4 L14.4 20.2 L11.4 13.5 L18 13.5 Z" fill="#fff" stroke="#1C1B18" stroke-width="1.6" stroke-linejoin="round"/></svg>';
function sv(vb,inner){return '<svg viewBox="'+vb+'" aria-hidden="true">'+inner+'</svg>'}
var REF=[sv("0 0 160 120",STY[0].svg),
 sv("0 0 160 120",'<rect width="160" height="120" fill="#FFF6E4"/><circle cx="80" cy="112" r="60" fill="#F2C14E"/><circle cx="80" cy="52" r="20" fill="#E8B48F"/><path d="M58 46 C58 26 102 26 102 46 C94 36 66 36 58 46 Z" fill="#3D3A33"/><circle cx="73" cy="54" r="2.4" fill="#2A2420"/><circle cx="87" cy="54" r="2.4" fill="#2A2420"/><path d="M74 62 q6 4 12 0" stroke="#8A3A3A" stroke-width="2.4" fill="none"/><path d="M50 120 C50 90 66 78 80 78 C94 78 110 90 110 120 Z" fill="#3D6B4F"/>'),
 sv("0 0 160 120",'<rect width="160" height="120" fill="#3D6B4F"/><rect x="18" y="16" width="124" height="70" rx="6" fill="#2F5A40"/><path d="M30 40 h50 M30 56 h70 M30 72 h36" stroke="#FFF6E4" stroke-width="4" stroke-linecap="round"/><circle cx="118" cy="52" r="14" fill="#F2C14E"/><rect x="0" y="96" width="160" height="24" fill="#C4573E"/><rect x="40" y="88" width="80" height="8" rx="3" fill="#FFF6E4"/>')];
function padi(pose){var face=pose==="side"?'<circle cx="68" cy="52" r="2.6" fill="#2A2420"/><path d="M70 64 q4 2 8 -1" stroke="#8A3A3A" stroke-width="2.4" fill="none" stroke-linecap="round"/>':
  '<circle cx="53" cy="52" r="2.6" fill="#2A2420"/><circle cx="67" cy="52" r="2.6" fill="#2A2420"/>'+(pose==="kaget"?'<ellipse cx="60" cy="64" rx="4" ry="5" fill="#8A3A3A"/>':'<path d="M53 62 q7 6 14 0" stroke="#8A3A3A" stroke-width="2.6" fill="none" stroke-linecap="round"/>');
  return '<rect width="120" height="120" fill="#FFF6E4"/><path d="M34 120 C34 92 46 82 60 82 C74 82 86 92 86 120 Z" fill="#F2C14E"/><circle cx="'+(pose==="side"?64:60)+'" cy="55" r="20" fill="#E8B48F"/><path d="M28 42 L60 18 L92 42 Z" fill="#E0C27A"/><path d="M28 42 h64" stroke="#B8962E" stroke-width="3"/>'+face}
var PADI_SCENE=sv("0 0 160 120",'<rect width="160" height="120" fill="#CFE6EE"/><circle cx="132" cy="24" r="12" fill="#F2C14E"/><rect y="86" width="160" height="34" fill="#93AE74"/><g transform="translate(10 18) scale(.72)">'+padi("front")+'</g><path d="M104 70 h22 l6 -8 v18 h-28 z" fill="#8FB0CF"/><path d="M132 66 q10 6 6 18" stroke="#8FB0CF" stroke-width="3" fill="none" stroke-dasharray="2 4"/><path d="M140 104 q-4 -14 0 -20 M146 104 q4 -14 0 -22" stroke="#3D6B4F" stroke-width="4" fill="none" stroke-linecap="round"/>').replace('<rect width="120" height="120" fill="#FFF6E4"/>','');
var FRAME=function(bg){return '<svg viewBox="0 0 1600 900" aria-hidden="true"><rect class="bgl" width="1600" height="900" fill="#ECEAE4"/><g class="bgd">'+'<rect width="1600" height="900" fill="#FFF6E4"/><circle cx="1350" cy="180" r="120" fill="#F2C14E"/><path d="M0 760 C400 660 800 760 1600 680 V900 H0 Z" fill="#93AE74"/>'+'</g>'+guru(560,250,3.2,"sg")+'<rect class="sub0" x="420" y="790" width="760" height="64" rx="10" fill="#111" opacity="0"/><text class="sub1" x="800" y="833" text-anchor="middle" '+FU+' font-size="34" font-weight="700" fill="#fff" opacity="0">Mengapa daun berwarna hijau?</text></svg>'};

async function GM(A,who,col,html){var m=document.createElement("div");m.className="m a gm";m.innerHTML='<span class="who" style="display:flex;align-items:center;gap:6px;color:'+col+'"><i style="width:18px;height:18px;border-radius:50%;background:'+col+';display:inline-block"></i>'+who+'</span><span class="think" style="color:#8A8578">sedang mengetik…</span>';var ms=A.el("msgs");ms.appendChild(m);ms.scrollTop=ms.scrollHeight;await A.wait(800);m.querySelector(".think").remove();var b=document.createElement("div");b.className="gmb";b.innerHTML=html;m.appendChild(b);ms.scrollTop=ms.scrollHeight;await A.wait(900)}
var DEMOS={
 kantor:{tabs:["Kantor Produksi Konten"],html:chatScr("a","Kantor Produksi Konten · Kelas 4","",'<span class="ubtn">9 divisi</span>'),steps:[
  ["Pendidik mengirim brief produksi kepada Koordinator.",async function(A){var e=A.el("empty");if(e)e.remove();await A.type("Brief: video 3 menit dan kursus mikro 4 potongan tentang fotosintesis untuk kelas 4 SD. Tujuan: peserta didik mampu menjelaskan bahan dan hasil fotosintesis. Gaya: kartu gaya Sawah pagi.",1);await A.send()}],
  ["Koordinator menyusun rencana kerja dan meminta persetujuan.",async function(A){await GM(A,"Koordinator","#3D3A33",'<table><tr><th>Tahap</th><th>Divisi</th><th>Keluaran</th></tr><tr><td>1</td><td>Riset dan Kurikulum</td><td>Lembar fakta bersumber</td></tr><tr><td>2</td><td>Penulis Naskah</td><td>Naskah video, teks 4 potongan</td></tr><tr><td>3</td><td>Desain Visual</td><td>Aset sesuai kartu gaya</td></tr><tr><td>4</td><td>Produksi Media, Pengembang Interaktif</td><td>Video, kursus mikro HTML</td></tr><tr><td>5</td><td>Kendali Mutu</td><td>Keputusan LOLOS/DIKEMBALIKAN</td></tr></table>Mohon persetujuan rencana ini, Bu.');await A.type("Rencana disetujui.");await A.send()}],
  ["Divisi Riset menyiapkan lembar fakta dari buku teks yang dilampirkan.",async function(A){await GM(A,"Riset dan Kurikulum","#6488BC","Lembar fakta selesai: 6 fakta kunci dengan rujukan halaman buku teks IPAS kelas 4 yang dilampirkan. Miskonsepsi yang perlu diluruskan: <b>tumbuhan mengambil makanan dari tanah</b>.")}],
  ["Penulis Naskah dan Desain Visual bekerja berdasarkan lembar fakta.",async function(A){await GM(A,"Penulis Naskah","#748F66","Naskah 6 adegan (±390 kata, ±3 menit) dan teks 4 potongan kursus mikro, masing-masing dengan 2 soal.");await GM(A,"Desain Visual","#B7657E","Lembar karakter Bu Rani, 6 ilustrasi adegan, dan sampul. Semua mengikuti palet Sawah pagi.")}],
  ["Produksi Media dan Pengembang Interaktif merakit produk.",async function(A){await GM(A,"Produksi Media","#C4573E","Video v01 dirakit: 2 menit 54 detik, teks terjemahan, musik 12%.");await GM(A,"Pengembang Interaktif","#5E8F3E","Kursus mikro HTML: 4 potongan terkunci berurutan, lencana di akhir.")}],
  ["Kendali Mutu menemukan masalah dan mengembalikan pekerjaan.",async function(A){await GM(A,"Kendali Mutu","#A9502F",'<b>DIKEMBALIKAN.</b><br>1. Penulis Naskah: potongan 3 soal 2 menyebut hasil fotosintesis “udara”; seharusnya “oksigen”.<br>2. Produksi Media: teks layar adegan 4 berisi 9 kata, terlalu kecil di ponsel. Ringkas menjadi maksimal 6 kata.')}],
  ["Setelah revisi, Kendali Mutu meloloskan dan Arsip menyiapkan paket.",async function(A){await GM(A,"Kendali Mutu","#A9502F","<b>LOLOS.</b> Skor rata-rata 9/10. Siap diperiksa pendidik.");await GM(A,"Arsip dan Distribusi","#A98466",'Paket disimpan: <b>2026-12_Kls4_IPAS_Fotosintesis_Video_v02</b> dan <b>…_Kursus-Mikro_v02</b>. Draf pesan untuk orang tua <b>belum dikirim</b>, menunggu persetujuan Ibu.')}],
  ["Pendidik memeriksa materi dan memberi keputusan akhir.",async function(A){await A.type("Materi sudah saya periksa. Video dan kursus disetujui. Pesan untuk orang tua saya kirim sendiri besok.");await A.send();await GM(A,"Koordinator","#3D3A33","Baik, Bu. Produksi ditutup. Catatan waktu dan kuota disimpan untuk produksi berikutnya.")}]]},
 bedah:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI"),steps:[
  ["Ketuk + lalu pilih 3 gambar referensi dari galeri.",async function(A){await A.click("attach");A.attachImgs(REF);await A.wait(400)}],
  ["Ketik permintaan analisis gaya. Jangan meminta gambar terlebih dahulu.",async function(A){await A.type("Saya lampirkan 3 gambar referensi. Jangan membuat gambar dulu. Analisis gayanya: warna (kode hex), bentuk, cahaya, komposisi, dan kesan. Lalu ringkas menjadi satu kalimat gaya.",1)}],
  ["Kirim pesannya.",async function(A){await A.send()}],
  ["AI menguraikan gaya ketiga gambar.",async function(A){await A.ai([{p:"Ketiga gambar memiliki gaya yang serupa. Berikut analisisnya:"},{table:[["Unsur","Temuan"],["Warna","kuning jagung #F2C14E, hijau daun #3D6B4F, krem #FFF6E4, bata #C4573E"],["Bentuk","bulat sederhana, tanpa garis tepi"],["Cahaya","rata, bayangan tipis"],["Komposisi","satu objek utama, ruang kosong lega"],["Kesan","hangat, ramah anak, suasana desa"]]}])}],
  ["Salin kalimat gaya dan simpan dalam kartu gaya.",async function(A){await A.ai([{p:"Kalimat gaya untuk digunakan kembali:"},{code:"Ilustrasi flat vektor, warna blok tanpa gradasi: kuning jagung #F2C14E, hijau daun #3D6B4F, krem #FFF6E4, aksen bata #C4573E. Bentuk bulat sederhana tanpa garis tepi, bayangan tipis, satu objek utama, ruang kosong lega, suasana hangat pedesaan."}]);await A.click("copy");A.note("Tersalin")}]]},
 terapkan:{tabs:["Aplikasi AI · gambar"],html:chatScr("a","Aplikasi AI · gambar","Ceritakan gambar yang mau dibuat."),steps:[
  ["Tempel kalimat gaya, lalu minta lembar karakter maskot.",async function(A){await A.type("Gunakan kalimat gaya ini: ilustrasi flat vektor, kuning jagung, hijau daun, krem… Buat lembar karakter maskot Si Padi: anak 9 tahun, caping kecil, kaus kuning. Tampak depan, samping, dan ekspresi terkejut.",1);await A.send()}],
  ["Tunggu hingga gambar selesai.",async function(A){await A.ai([{p:"Berikut lembar karakter Si Padi:"},{grid:[sv("0 0 120 120",padi("front")),sv("0 0 120 120",padi("side")),sv("0 0 120 120",padi("kaget"))]}])}],
  ["Simpan gambarnya. Lampirkan kembali setiap meminta adegan baru.",async function(A){await A.click("attach");A.attachImgs([sv("0 0 120 120",padi("front"))]);await A.type("Si Padi sedang menyiram tanaman di kebun sekolah. Wajah, caping, dan pakaian harus sama persis dengan lembar karakter terlampir. Tanpa tulisan.",1);await A.send()}],
  ["Tokoh tetap konsisten pada adegan baru.",async function(A){await A.ai([{img:PADI_SCENE}]);await A.chips(["Buat versi pagi hari","Tambahkan teman Si Padi"])}]]},
 naskah:{tabs:["Divisi Penulis Naskah"],html:chatScr("a","Divisi Penulis Naskah"),steps:[
  ["Tempel prompt dari perakit naskah di atas.",async function(A){await A.fill("PERAN: Kamu adalah Divisi Penulis Naskah di kantor produksi konten pembelajaran. Saya pendidik kelas 4 SD. TUGAS: Susun naskah video 3 menit tentang \"mengapa daun berwarna hijau\"… Tampilkan sebagai TABEL papan cerita. Sebelum menulis, ajukan maksimal 2 pertanyaan.")}],
  ["Kirim. AI bertanya terlebih dahulu tentang peserta didik.",async function(A){await A.send();await A.ai([{p:"Baik. Sebelum menulis, saya perlu mengetahui dua hal:"},{ol:["Apakah peserta didik sudah mengenal istilah \"fotosintesis\"?","Jeda pertanyaan sebaiknya di tengah atau menjelang akhir video?"]}])}],
  ["Jawab dengan singkat.",async function(A){await A.type("Belum mengenal istilah itu. Jeda pertanyaan di tengah.");await A.send()}],
  ["Naskah tersusun sebagai tabel papan cerita.",async function(A){await A.ai([{table:[["No","Waktu","Narasi","Visual","Teks layar","Bidikan"],["1","0–6","Pernahkah kalian bertanya, mengapa daun berwarna hijau?","Daun besar bergoyang","Mengapa daun hijau?","Dekat"],["2","6–16","Halo, anak-anak! Saya Bu Rani…","Bu Rani dan daun","Rahasia daun","Setengah badan"],["3","16–28","Klorofil menangkap cahaya matahari…","Diagram dapur daun","Fotosintesis","Grafis penuh"],["4","28","Apa nama zat hijau di dalam daun?","Layar pertanyaan","Jeda bertanya","Grafis penuh"]]}]);await A.chips(["Serahkan ke Kendali Mutu","Persingkat menjadi 2 menit"])}],
  ["Serahkan kepada Kendali Mutu sebelum masuk produksi.",async function(A){await A.click("chip0");await A.fill("Berperanlah sebagai Divisi Kendali Mutu. Periksa naskah ini: ketepatan materi, keterbacaan untuk kelas 4, dan durasi. Putuskan LOLOS atau DIKEMBALIKAN.");await A.send();await A.ai([{p:"DIKEMBALIKAN ke Penulis Naskah: adegan 3 menyebut “klorofil” tanpa penjelasan sederhana. Tambahkan perumpamaan “zat hijau yang menangkap cahaya, seperti panel surya kecil”. Durasi total 2 menit 52 detik, sesuai."}])}]]},
 studio:{tabs:["Studio Avatar"],html:'<div class="scr" data-scr="a"><div class="apptop"><span class="nm"><i></i>Studio Avatar · Video baru</span><span class="ubtn pr" data-el="make">Buat video</span></div><div class="st2"><div class="stg"><div class="stl">'+
   '<label>Naskah<div class="fld tall" data-el="script"></div></label><label>Avatar<div class="avpick"><span data-el="av0">'+av(1)+'</span><span data-el="av1">'+sv("0 0 160 200",guru(0,0,1))+'</span><span data-el="av2">'+av(3)+'</span></div></label>'+
   '<label>Suara<div class="fld" data-el="voice">Pilih suara…</div></label><label>Latar<div class="row" style="gap:6px"><span class="ubtn" data-el="bgup">+ Unggah</span><span data-el="bgth"></span></div></label></div>'+
   '<div class="str"><div class="canvas" data-el="cv">'+FRAME()+'</div><div class="row" style="justify-content:space-between"><span class="ubtn" data-el="prev">▶ Pratinjau</span><span style="font-size:11.5px;color:#6B675E" data-el="dur">0:00</span></div></div></div></div></div>',steps:[
  ["Tempel naskah yang telah lolos Kendali Mutu, satu adegan satu paragraf.",async function(A){await A.fill("Pernahkah kalian bertanya, mengapa hampir semua daun berwarna hijau?\n\nHalo, anak-anak! Saya Bu Rani. Hari ini kita akan mengungkap rahasia daun.\n\nDi dalam daun terdapat zat hijau yang bernama klorofil…","script");A.el("dur").textContent="± 2:48"}],
  ["Pilih avatar yang paling sesuai dengan kelas.",async function(A){await A.click("av1");A.el("av1").classList.add("sel")}],
  ["Pilih suara berbahasa Indonesia, lalu dengarkan contohnya.",async function(A){await A.click("voice");A.el("voice").textContent="Bahasa Indonesia · Perempuan · Hangat ▸"}],
  ["Unggah latar sesuai kartu gaya.",async function(A){await A.click("bgup");A.el("bgth").innerHTML='<span class="thumbs"><span>'+REF[0]+'</span></span>';A.el("cv").classList.add("bg2");await A.wait(500)}],
  ["Ketuk Buat video dan tunggu prosesnya.",async function(A){await A.click("make");var cv=A.el("cv"),g=document.createElement("div");g.className="gen";g.innerHTML='<span>Membuat video…</span><div class="bar2"><i></i></div>';cv.appendChild(g);await A.wait(60);g.querySelector("i").style.width="100%";await A.wait(2400);g.remove();A.note("Video selesai")}],
  ["Putar hasilnya. Periksa gerak bibir dan pengucapan istilah sulit.",async function(A){await A.click("prev");var cv=A.el("cv");cv.classList.add("talk");cv.querySelector(".sub0").setAttribute("opacity",".85");cv.querySelector(".sub1").setAttribute("opacity","1");await A.wait(2600);cv.classList.remove("talk")}]]},
 editor:{tabs:["Editor Video"],html:'<div class="scr" data-scr="a"><div class="ed"><div class="edtop"><span>Daun-Hijau_v01</span><span class="ubtn pr" data-el="exp">Ekspor</span></div><div class="prev"><div class="pf">'+FRAME().replace('class="bgd"','class="bgd" style="opacity:1"')+'<span class="subt" data-el="sub">Mengapa daun berwarna hijau?</span></div></div>'+
   '<div class="tools"><span data-el="t1">Teks otomatis</span><span data-el="t2">Musik</span><span>Transisi</span><span>Label bawah</span></div><div class="tline"><span class="ph2" data-el="ph"></span>'+
   '<div class="trk"><span class="lb">Video</span>'+[["Pembuka","#F2C14E",1],["Bu Rani","#E79AB4",1.6],["Diagram","#8FB0CF",2],["Sawah","#93AE74",1.6],["Ringkas","#C9B6E4",1]].map(function(c,i){return '<span class="cl hid" data-el="v'+i+'" style="flex:'+c[2]+';background:'+c[1]+'">'+c[0]+'</span>'}).join("")+'</div>'+
   '<div class="trk"><span class="lb">Teks</span>'+[1,1.6,2,1.6,1].map(function(f,i){return '<span class="cl hid" data-el="s'+i+'" style="flex:'+f+';background:#EDE7DA">Aa</span>'}).join("")+'</div>'+
   '<div class="trk"><span class="lb">Musik</span><span class="cl hid" data-el="mu" style="flex:1;background:#B3CABF">♪ musik-pelan.mp3 · 12%</span></div></div></div></div>',steps:[
  ["Masukkan klip dan urutkan sesuai papan cerita.",async function(A){for(var i=0;i<5;i++){A.el("v"+i).classList.remove("hid");await A.wait(280)}}],
  ["Ketuk Teks otomatis, lalu periksa ejaannya satu per satu.",async function(A){await A.click("t1");for(var i=0;i<5;i++){A.el("s"+i).classList.remove("hid");await A.wait(200)}A.el("sub").classList.add("on")}],
  ["Tambahkan musik latar pelan, volume sekitar 10–15%.",async function(A){await A.click("t2");A.el("mu").classList.remove("hid");A.note("Volume musik 12%")}],
  ["Putar dari awal untuk pemeriksaan akhir.",async function(A){var p=A.el("ph");p.style.left="calc(100% - 16px)";await A.wait(2600)}],
  ["Ekspor: MP4, 1080p, 30 fps.",async function(A){await A.click("exp");var ed=A.el("exp").closest(".ed"),o=document.createElement("div");o.className="exp";o.innerHTML='<b>Ekspor video</b><div class="opt2"><span>720p</span><span class="sel">1080p</span><span>4K</span></div><div class="opt2"><span class="sel">MP4</span><span>30 fps</span></div><div class="bar2"><i></i></div><span data-x>Mengekspor…</span>';ed.style.position="relative";ed.appendChild(o);await A.wait(500);o.querySelector("i").style.width="100%";await A.wait(2200);o.querySelector("[data-x]").textContent="Selesai · 2026-12_Kls4_IPAS_Daun-Hijau_Video_v01.mp4";await A.wait(1400)}]]},
 gamestyle:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI")+'<div class="pv" data-el="pv" style="left:42%"><div class="pvbar"><span>Pratinjau · Panen Pecahan</span><span class="ubtn" data-el="share">Bagikan</span></div><div class="pvbody"><div class="gq" data-el="gq"><div class="ghead">'+sv("0 0 300 70",'<rect width="300" height="70" fill="#BFE0F0"/><circle cx="260" cy="20" r="12" fill="#F2C14E"/><rect y="46" width="300" height="24" fill="#93AE74"/><text x="16" y="38" '+FD+' font-size="26" fill="#1C1B18">Panen Pecahan</text>')+'</div><div style="display:flex;justify-content:space-between;font-size:12px"><span>Level 1 · Soal 2/4</span><span data-el="gs">Skor 10</span></div><div class="bar"><i></i></div><b>Berapa bagian sawah yang sudah dipanen?</b><span class="o" data-el="o1">1/4</span><span class="o" data-el="o2">2/4</span><span class="o" data-el="o3">3/4</span></div></div></div>',steps:[
  ["Versi pertama sudah berjalan, tetapi tampilannya masih polos.",async function(A){A.el("msgs").innerHTML='<div class="m u">Buat permainan kuis pecahan untuk kelas 3 dengan misi membantu Pak Tani memanen sawah…</div><div class="m a"><span class="who">AI</span><p>Permainan selesai. Silakan coba di panel pratinjau.</p></div>';var em=A.el("empty");if(em)em.remove();A.el("pv").classList.add("on");await A.wait(900)}],
  ["Ketuk + lalu unggah tangkapan layar referensi gaya.",async function(A){await A.click("attach");A.attachImgs([REF[0],REF[2]])}],
  ["Minta perubahan tampilan saja, tanpa mengubah isi soal.",async function(A){await A.type("Ubah tampilan permainan mengikuti gambar referensi ini: flat, krem, hijau daun, kuning jagung, tombol bulat besar, dengan gambar sawah di bagian atas. Isi soal dan cara bermain jangan diubah.",1);await A.send()}],
  ["AI memperbarui tampilannya.",async function(A){await A.ai([{p:"Tampilan telah diperbarui. Warna diambil dari referensi, tombol dibuat bulat dan besar, dan pemandangan sawah ditambahkan di bagian atas. Isi soal tidak diubah."}]);A.el("gq").classList.add("sty");await A.wait(700)}],
  ["Uji kembali di pratinjau sebelum dibagikan.",async function(A){await A.click("o2");A.el("o2").classList.add("ok");A.el("gs").textContent="Skor 24";await A.wait(600);await A.click("share");A.note("Tautan disalin")}]]},
 formqr:{tabs:["Formulir","Lembar kerja"],html:'<div class="scr" data-scr="a"><div class="apptop"><span class="nm"><i style="background:#6B4E9B"></i>Formulir · Absen Kelas 5</span><span class="ubtn pr" data-el="kirim">Kirim</span></div><div class="fm">'+
   '<div class="fcard hd"><b>Absen Pagi Kelas 5</b><span>Isi sebelum bel masuk. Cukup nama panggilan.</span></div>'+
   '<div class="fcard hid" data-el="q1"><b>Nama panggilan</b><div class="fld">Jawaban singkat</div></div>'+
   '<div class="fcard hid" data-el="q2"><b>Perasaanmu pagi ini</b><span>○ Semangat &nbsp; ○ Biasa &nbsp; ○ Ngantuk &nbsp; ○ Sedih</span></div>'+
   '<div class="fcard hid" data-el="q3"><b>Pemanasan: 1/2 dari 10 kelereng adalah…</b><span>○ 2 &nbsp; ○ 5 &nbsp; ○ 8</span></div>'+
   '<span class="ubtn" data-el="addq" style="align-self:flex-start">+ Tambah pertanyaan</span>'+
   '<div class="fcard hid" data-el="qr" style="align-items:center"><b>Tautan & QR siap dicetak</b><svg class="qrm" viewBox="0 0 21 21">'+(function(){var q=qrcode(0,"L");q.addData("https://contoh.form/absen-kelas5");q.make();var n=q.getModuleCount(),d="";for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))d+="M"+c+" "+r+"h1v1h-1z";return '<rect width="21" height="21" fill="#fff"/><path d="'+d+'" fill="#1C1B18"/>'})()+'</svg><span style="font-size:11px;color:#6B675E">Ini contoh, bukan tautan sungguhan</span></div></div></div>'+
   '<div class="scr" data-scr="b"><div class="apptop"><span class="nm"><i style="background:#2F7D4A"></i>Lembar kerja · Rekap Absen Kelas 5</span><span class="ubtn">Bagikan</span></div><div class="sh"><div class="fx"><b>fx</b><span data-el="fx"></span></div><table><tr><th></th><th>A · Waktu</th><th>B · Nama</th><th>C · Perasaan</th><th>D · Pemanasan</th></tr>'+
   [["07.01","Rani","Semangat","5"],["07.02","Bayu","Biasa","5"],["07.03","Sinta","Ngantuk","2"],["07.05","Dimas","Semangat","5"],["07.06","Ayu","Sedih","5"]].map(function(r,i){return '<tr class="hid" data-el="r'+i+'"><th>'+(i+2)+'</th><td>'+r.join("</td><td>")+'</td></tr>'}).join("")+
   '<tr><th>8</th><td colspan="2"><b>Semangat</b></td><td data-el="res" colspan="2"></td></tr></table></div></div>',steps:[
  ["Buat formulir baru dan tambahkan 3 pertanyaan singkat.",async function(A){for(var i=1;i<=3;i++){await A.click("addq");A.el("q"+i).classList.remove("hid");await A.wait(200)}}],
  ["Ketuk Kirim, salin tautannya, lalu jadikan kode QR.",async function(A){await A.click("kirim");A.el("qr").classList.remove("hid");A.el("qr").scrollIntoView({block:"nearest"});A.note("Tautan disalin");await A.wait(800)}],
  ["Peserta didik memindai QR di pintu kelas dan mengisi formulir.",async function(A){A.note("5 jawaban masuk");await A.wait(900);await A.tab(1)}],
  ["Jawaban masuk otomatis ke lembar kerja.",async function(A){for(var i=0;i<5;i++){A.el("r"+i).classList.remove("hid");await A.wait(320)}}],
  ["Minta AI menyusun rumus rekap, lalu tempel di sel.",async function(A){var f=A.el("fx");var t='=COUNTIF(C2:C40;"Semangat")';for(var i=0;i<t.length;i++){f.textContent+=t[i];if(i%2===0)await A.wait(40)}await A.wait(300);A.el("res").textContent="2 murid";A.note("Rekap otomatis jadi")}]]},
 konektor:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI","Mau dibantu apa hari ini?").replace(/<\/div>$/,'<div class="cmenu" data-el="menu" hidden><div class="ci" style="font-weight:700;color:#6B675E">Konektor</div><div class="ci" data-el="cg">Gmail<span class="tg" data-el="tg1"></span></div><div class="ci" data-el="cc">Google Calendar<span class="tg" data-el="tg2"></span></div><div class="ci">Google Drive<span class="tg"></span></div></div></div>'),steps:[
  ["Ketuk + lalu buka daftar konektor.",async function(A){await A.click("attach");A.el("menu").hidden=false;await A.wait(500)}],
  ["Nyalakan Gmail dan Google Calendar. Izinkan di layar persetujuan.",async function(A){await A.click("cg");A.el("tg1").classList.add("on");await A.wait(300);await A.click("cc");A.el("tg2").classList.add("on");A.note("Gmail & Calendar tersambung");await A.wait(900);A.el("menu").hidden=true}],
  ["Sampaikan tugas kepada Divisi Arsip dan Distribusi.",async function(A){await A.type("Periksa surel minggu ini dari dinas dan kepala sekolah. Mana yang memerlukan tindakan saya? Ringkas beserta tenggatnya.",1);await A.send()}],
  ["AI membaca Gmail, lalu menyusun ringkasan.",async function(A){var r=document.createElement("div");r.className="toolrun";r.textContent="🔎 Membaca Gmail · 14 email minggu ini";A.el("msgs").appendChild(r);await A.wait(900);
    await A.ai([{p:"Ada 3 surel yang memerlukan tindakan:"},{table:[["Dari","Perlu apa","Tenggat"],["Dinas","Unggah nilai rapor ke aplikasi","Jumat 12 Des"],["Kepala sekolah","Kirim jadwal remedial kelas 4","Rabu 10 Des"],["Panitia lomba","Daftarkan 3 peserta didik untuk lomba cerdas cermat","Senin 15 Des"]]},{p:"Apakah perlu saya masukkan ke kalender dengan pengingat H-1?"}]);await A.chips(["Ya, masukkan","Ubah terlebih dahulu"])}],
  ["Berikan persetujuan. AI hanya bertindak setelah diizinkan.",async function(A){await A.click("chip0");var r=document.createElement("div");r.className="toolrun";r.textContent="📅 Menambah 3 acara ke Google Calendar";A.el("chips").hidden=true;A.el("msgs").appendChild(r);await A.wait(900);
    await A.ai([{p:"Selesai. Tiga acara telah masuk kalender, masing-masing dengan pengingat sehari sebelumnya. Apakah perlu disiapkan draf balasan untuk kepala sekolah?"}])}]]},
 drive:{tabs:["Drive"],html:'<div class="scr" data-scr="a"><div class="apptop"><span class="nm"><i style="background:#D5A445"></i>Drive</span><span class="ubtn pr" data-el="newb">+ Baru</span></div><div class="drv"><div class="side"><span class="on">Drive saya</span><span>Terbaru</span><span>Dibagikan</span><span>Sampah</span></div><div class="main">'+
   '<div class="fld" data-el="q" style="min-height:30px;font-size:12.5px;color:#9A958A">Telusuri di Drive</div><div class="crumb" data-el="crumb">Drive saya › Unduhan</div>'+
   '<div data-el="list" style="display:flex;flex-direction:column;gap:6px">'+
   '<div class="frow" data-el="fA"><i class="f"></i>IMG_20261204_0931.jpg</div><div class="frow" data-el="fB"><i class="v"></i><span data-el="fBn">video final fix banget.mp4</span></div><div class="frow" data-el="fC"><i class="h"></i>Untitled document</div><div class="frow" data-el="fD"><i class="h"></i>game (2).html</div><div class="frow" data-el="fE"><i class="f"></i>pinterest 3.png</div></div></div></div></div>',steps:[
  ["Berkas masih tersebar. Buat folder proyek terlebih dahulu.",async function(A){await A.click("newb");var r=document.createElement("div");r.className="frow new";r.dataset.el="proj";r.innerHTML='<i></i>2026-12_Daun-Hijau_Video';A.el("list").prepend(r);await A.wait(500)}],
  ["Di dalamnya, buat 5 subfolder paket produksi.",async function(A){await A.click("proj");A.el("crumb").textContent="Drive saya › Kls4_IPAS › 2026-12_Daun-Hijau_Video";var L=A.el("list"),keep=["fB","fE"];$$(".frow",L).forEach(function(x){if(keep.indexOf(x.dataset.el)<0)x.classList.add("hid")});
    for(var i=0;i<5;i++){var r=document.createElement("div");r.className="frow new";r.innerHTML='<i></i>'+["01_referensi","02_naskah-prompt","03_aset","04_proyek","05_final"][i];L.insertBefore(r,A.el("fB"));await A.wait(260)}}],
  ["Ganti nama berkas dengan pola penamaan yang sama.",async function(A){await A.click("fB");var n=A.el("fBn"),t="2026-12_Kls4_IPAS_Daun-Hijau_Video_v01.mp4";n.textContent="";for(var i=0;i<t.length;i+=2){n.textContent=t.slice(0,i+2);await A.wait(30)}A.el("fB").classList.add("new")}],
  ["Pindahkan ke folder yang sesuai.",async function(A){await A.wait(300);A.el("fB").classList.add("hid");A.el("fE").classList.add("hid");A.note("2 file dipindahkan");await A.wait(800)}],
  ["Tahun berikutnya, cukup cari: ketik “Daun-Hijau”.",async function(A){await A.type("Daun-Hijau","q");A.note("1 folder · 9 file ditemukan")}]]}
};

function Demo(fig){
  var key=fig.dataset.demo,D=DEMOS[key],stage=$(".stage",fig),tabs=$(".tabs",fig),cap=fig.nextElementSibling,steps=$(".steps",cap),run=0,played=false;
  steps.innerHTML=D.steps.map(function(s){return "<li>"+esc(s[0])+"</li>"}).join("");
  var cur={x:0,y:0};
  function reset(){stage.innerHTML=D.html+CUR;tabs.innerHTML=D.tabs.map(function(t,i){return '<span class="wtab'+(i===0?' on':'')+'" data-tab="'+i+'">'+esc(t)+'</span>'}).join("");
    $$(".scr",stage).forEach(function(s,i){s.hidden=i!==0});$$("li",steps).forEach(function(l){l.className=""});cur={x:stage.clientWidth*0.7,y:stage.clientHeight*0.55};mv(cur.x,cur.y,true)}
  function mv(x,y,instant){var c=$(".cursor",stage);if(!c)return;if(instant){c.style.transition="none";c.style.transform="translate("+x+"px,"+y+"px)";c.offsetWidth;c.style.transition=""}else c.style.transform="translate("+x+"px,"+y+"px)";cur={x:x,y:y}}
  function scr(){return $$(".scr",stage).filter(function(s){return !s.hidden})[0]}
  function el(n){var s=scr(),e=s&&s.querySelector('[data-el="'+n+'"]');return e||stage.querySelector('[data-el="'+n+'"]')}
  function A(tok){
    var sp=RM?0:1;
    function chk(){if(tok!==run)throw "stop"}
    function wait(ms){return new Promise(function(r){setTimeout(r,ms*sp)}).then(chk)}
    async function move(n){var e=typeof n==="string"?el(n):n;if(!e)return;var r=e.getBoundingClientRect(),s=stage.getBoundingClientRect();mv(Math.min(r.left-s.left+Math.min(r.width*0.55,r.width-6),s.width-20),Math.min(r.top-s.top+r.height*0.6,s.height-20));await wait(820)}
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
        else if(b.ol){var o=document.createElement("ol");m.appendChild(o);for(var k=0;k<b.ol.length;k++){var li=document.createElement("li");li.textContent=b.ol[k];o.appendChild(li);bottom();await wait(420)}}
        else if(b.code){var c=document.createElement("div");c.style.cssText="background:#F3EFE6;border-radius:10px;padding:10px 10px 10px 10px;padding-top:28px;font-family:var(--f-mono);font-size:11.5px;white-space:pre-wrap;color:#476638;position:relative";c.textContent=b.code;var cb=document.createElement("span");cb.className="ubtn";cb.dataset.el="copy";cb.textContent="Salin";cb.style.cssText="position:absolute;right:6px;top:4px;font-size:11px;padding:2px 8px";c.appendChild(cb);m.appendChild(c);await wait(500)}
        else if(b.img){var g=document.createElement("div");g.className="img-gen blur";g.innerHTML=b.img;m.appendChild(g);bottom();await wait(300);g.classList.remove("blur");await wait(1600)}
        else if(b.grid){var gr=document.createElement("div");gr.className="grid3";gr.innerHTML=b.grid.map(function(s){return '<div class="blur">'+s+'</div>'}).join("");m.appendChild(gr);bottom();await wait(300);var ds=$$("div",gr);for(var q=0;q<ds.length;q++){ds[q].classList.remove("blur");await wait(500)}await wait(600)}
        bottom();await wait(250)}
      bottom();await wait(400)}
    async function chips(arr){var ch=el("chips");ch.innerHTML=arr.map(function(c,i){return '<span data-el="chip'+i+'">'+esc(c)+'</span>'}).join("");ch.hidden=false;await wait(500)}
    function attachImgs(arr){var at=el("att");at.innerHTML='<div class="thumbs">'+arr.map(function(s){return '<span>'+s+'</span>'}).join("")+'</div>';at.hidden=false}
    function note(t){var n=document.createElement("div");n.textContent=t;n.style.cssText="position:absolute;left:50%;bottom:76px;transform:translateX(-50%);background:#1F1F1F;color:#fff;font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:999px;z-index:21;white-space:nowrap";stage.appendChild(n);setTimeout(function(){n.remove()},1500)}
    async function tab(i){var t=$$(".wtab",tabs)[i];var r=t.getBoundingClientRect(),s=stage.getBoundingClientRect();mv(r.left-s.left+r.width/2,Math.max(4,r.top-s.top+r.height/2));await wait(820);$$(".wtab",tabs).forEach(function(x,j){x.classList.toggle("on",j===i)});$$(".scr",stage).forEach(function(s,j){s.hidden=j!==i});await wait(300)}
    return {wait:wait,click:click,type:type,fill:fill,send:send,ai:ai,chips:chips,attachImgs:attachImgs,note:note,tab:tab,el:el};
  }
  async function play(){run++;var tok=run;reset();var api=A(tok),lis=$$("li",steps);
    try{for(var i=0;i<D.steps.length;i++){lis.forEach(function(l,j){l.className=j<i?"dn":(j===i?"cur":"")});await D.steps[i][1](api);await api.wait(500)}lis.forEach(function(l){l.className="dn"})}catch(e){if(e!=="stop")console.error(e)}}
  $("[data-play]",cap).addEventListener("click",function(){played=true;play()});
  reset();
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!played){played=true;play();io.disconnect()}})},{threshold:.45});io.observe(fig)}
}
$$(".demo").forEach(Demo);
$$(".deck").forEach(initDeck);
})();
