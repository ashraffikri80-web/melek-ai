import re
P='/home/user/b/m1_app.js'
s=open(P).read()
def rep(a,b):
    global s
    c=s.count(a); assert c==1,(c,a[:90]); s=s.replace(a,b)
# demo captions
for a,b in [
 ('"Ketuk “Percakapan baru” agar mulai dari nol."','"Tekan “Percakapan baru” untuk memulai dari awal."'),
 ('"Ketuk kotak pesan, lalu ketik pertanyaannya."','"Tekan kotak pesan, lalu ketik pertanyaan."'),
 ('"Ketuk tombol kirim."','"Tekan tombol kirim."'),
 ('"Baca jawabannya sampai selesai."','"Baca jawaban hingga selesai."'),
 ('"Tulis prompt dengan lima unsur PIKAT."','"Tulis prompt dengan lima unsur PIKAT."'),
 ('"Kirim, lalu tunggu tabelnya."','"Kirim, lalu tunggu tabelnya."'),
 ('"Belum pas? Ketuk atau ketik kalimat perbaikan."','"Belum sesuai? Tekan atau ketik kalimat perbaikan."'),
 ('"AI memperbaiki tanpa mengulang dari awal."','"AI memperbaiki tanpa mengulang dari awal."'),
 ('"Tulis maunya pakai bahasa Indonesia, minta diubah jadi prompt Inggris."','"Tulis kebutuhan dalam bahasa Indonesia, lalu minta diubah menjadi prompt bahasa Inggris."'),
 ('"AI bertanya dulu supaya prompt-nya lengkap."','"AI bertanya terlebih dahulu agar prompt lengkap."'),
 ('"Jawab singkat saja, pakai bahasa Indonesia."','"Jawab secara singkat dalam bahasa Indonesia."'),
 ('"AI menulis prompt bahasa Inggris. Ketuk Salin."','"AI menulis prompt bahasa Inggris. Tekan Salin."'),
 ('"Jawabannya rinci, dan tetap dalam bahasa Indonesia."','"Jawaban rinci dan tetap dalam bahasa Indonesia."'),
 ('"Ketuk tombol tambah untuk melampirkan berkas."','"Tekan tombol tambah untuk melampirkan berkas."'),
 ('"Tanyakan sesuatu tentang isi buku."','"Ajukan pertanyaan tentang isi buku."'),
 ('"Jawaban merujuk ke halaman buku. Cek rujukannya."','"Jawaban merujuk ke halaman buku. Periksa rujukannya."'),
 ('"Tuliskan gambar yang diinginkan: siapa, di mana, gaya."','"Deskripsikan gambar yang diinginkan: siapa, di mana, dan gayanya."'),
 ('"Minta perubahan kecil di percakapan yang sama."','"Minta perubahan kecil di percakapan yang sama."'),
 ('"Tulis topik, jumlah slide, dan pendengarnya."','"Tulis topik, jumlah slide, dan sasaran audiens."'),
 ('"Periksa isinya sebelum dipakai."','"Periksa isi sebelum digunakan."'),
 ('"Saran: ganti foto contoh dengan foto desa sendiri, dan cek angka pemakaian air sebelum ditampilkan."','"Saran: ganti foto contoh dengan foto desa sendiri, dan verifikasi angka pemakaian air sebelum ditampilkan."'),
 ('"Tempel resep game dan sebutkan topiknya."','"Tempelkan resep permainan dan sebutkan topiknya."'),
 ('"Buatkan game kuis satu halaman HTML untuk HP: 5 soal tentang bagian tumbuhan, kelas 4, waktu 10 detik per soal, skor, tombol besar."','"Buatkan permainan kuis satu halaman HTML untuk ponsel: 5 soal tentang bagian tumbuhan, kelas 4, waktu 10 detik per soal, skor, tombol besar."'),
 ('"AI menulis kode game. Tidak perlu dipahami."','"AI menulis kode permainan. Kode tidak perlu dipahami."'),
 ('{p:"Saya buatkan game kuisnya:"}','{p:"Berikut permainan kuisnya:"}'),
 ('"Hasilnya muncul di panel pratinjau."','"Hasil tampil di panel pratinjau."'),
 ('"Coba mainkan sendiri."','"Uji coba dengan memainkannya."'),
 ('"Bagikan tautannya ke murid."','"Bagikan tautannya kepada peserta didik."'),
 ('"Minta AI membuat halaman absen mood."','"Minta AI membuat halaman absensi suasana hati."'),
 ('"Buat halaman absen mood untuk kelas 6: nama panggilan, pilih perasaan, tombol Hadir, rekap untuk guru."','"Buat halaman absensi suasana hati untuk kelas 6: nama panggilan, pilihan perasaan, tombol Hadir, dan rekap untuk guru."'),
 ('{p:"Halaman absennya sudah jadi. Coba di panel pratinjau."}','{p:"Halaman absensi sudah selesai. Silakan uji coba di panel pratinjau."}'),
 ('"Murid menulis nama panggilan."','"Peserta didik menulis nama panggilan."'),
 ('"Memilih perasaannya hari ini."','"Peserta didik memilih perasaannya hari ini."'),
 ('"Ketuk Hadir. Rekap tercatat untuk guru."','"Tekan Hadir. Rekap tercatat untuk guru."'),
 ('Pratinjau · Absen Mood Kelas 6','Pratinjau · Absensi Suasana Hati Kelas 6'),
 ('{p:"Boleh, dua pertanyaan dulu ya:"}','{p:"Baik, saya perlu dua informasi terlebih dahulu:"}'),
 ('{p:"Ini prompt-nya:"}','{p:"Berikut prompt-nya:"}'),
]: rep(a,b)
# twophase user text
m=re.search(r'await A\.type\("Ubah permintaanku jadi prompt bahasa Inggris[^"]*"',s); assert m
t=m.group(0).replace("Ubah permintaanku jadi","Ubahlah permintaan saya menjadi").replace("Kalau ada yang kurang, tanya dulu.","Jika ada yang kurang, tanyakan terlebih dahulu.").replace("Permintaanku: aku guru","Permintaan saya: saya guru").replace("mau bikin","ingin menyusun")
s=s[:m.start()]+t+s[m.end():]
print(t)
# agent demo
a=s.index(' agent:{tabs:'); b=s.index(' game:{tabs:')
s=s[:a]+''' agent:{tabs:["Kantor Agen AI"],html:chatScr("a","Kantor Agen AI · Kelas 5","",'<span class="ubtn">6 divisi</span>'),steps:[
  ["Sampaikan permintaan kepada Koordinator, seperti klien kepada firma.",async function(A){var e=A.el("empty");if(e)e.remove();await A.type("Siapkan paket pembelajaran pecahan senilai untuk kelas 5: ringkasan materi satu halaman, 10 soal berjenjang, dan 6 slide.",1);await A.send()}],
  ["Koordinator menyusun rencana kerja dan membagi tugas.",async function(A){await GM(A,"Koordinator","#3D3A33",'Rencana kerja:<br>1. Riset: rangkum materi dari buku teks kelas 5<br>2. Penulis: ringkasan dan 10 soal<br>3. Desain: 6 slide sesuai kartu gaya<br>4. Kendali mutu: periksa sebelum diserahkan')}],
  ["Divisi Riset mengumpulkan bahan beserta rujukannya.",async function(A){await GM(A,"Riset","#6488BC","Bahan terkumpul dari Buku Matematika Kelas 5 (bab pecahan). Konsep kunci: pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama.")}],
  ["Divisi Penulis dan Desain bekerja berdasarkan bahan tersebut.",async function(A){await GM(A,"Penulis","#748F66",'Ringkasan selesai. 10 soal: 3 mudah, 4 sedang, 3 penalaran.');await GM(A,"Desain","#B7657E",'6 slide selesai dengan palet kuning jagung dan hijau daun.')}],
  ["Kendali mutu menemukan kesalahan dan mengembalikannya.",async function(A){await GM(A,"Kendali mutu","#A9502F",'<b>Dikembalikan ke Penulis:</b> kunci soal nomor 7 tertulis 3/5, seharusnya 6/10 senilai 3/5 sehingga pilihan B juga benar. Soal perlu direvisi agar hanya satu jawaban benar.')}],
  ["Setelah revisi, Administrasi mengarsipkan dan meminta izin.",async function(A){await GM(A,"Administrasi","#A98466",'Berkas disimpan sebagai <b>2026-12_Kls5_MTK_Pecahan-Senilai_v02</b>. Draf pesan untuk grup wali kelas sudah siap. <b>Belum dikirim</b>, menunggu persetujuan Ibu.')}],
  ["Pendidik membaca hasil akhir, lalu memutuskan.",async function(A){await A.type("Terima kasih. Pesan untuk grup jangan dikirim dulu, saya periksa besok pagi.");await A.send();await GM(A,"Koordinator","#3D3A33","Baik, Bu. Paket selesai dan sudah lolos kendali mutu. Pengiriman ditunda sampai ada persetujuan.")}]]},
'''+s[b:]
# boot additions: cek, token, rencana
CEK='''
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
  function u(){var t=inp.value,w=(t.match(/\\S+/g)||[]).length,tk=Math.max(0,Math.round(t.replace(/\\s+/g," ").length/4));
    $("#tkW").textContent=w;$("#tkT").textContent=tk;$("#tkX").textContent=(tk*55).toLocaleString("id-ID");
    var parts=[],buf="",cnt=0;t.split(/(\\s+)/).forEach(function(piece){if(/^\\s+$/.test(piece)){buf+=piece;return}var i=0;while(i<piece.length){var n=piece.length-i<=5?piece.length-i:3+(cnt%3);parts.push(buf+piece.substr(i,n));buf="";i+=n;cnt++}});
    $("#tkV").innerHTML=parts.slice(0,160).map(function(p){return "<span>"+esc(p)+"</span>"}).join("")+(parts.length>160?" …":"")}
  inp.addEventListener("input",u);u();
  var r=$("#rencanaHemat");if(r){r.value=store.get("rencana","");r.addEventListener("input",function(){store.set("rencana",r.value)})}})();
'''
rep('\n/* ---------- Penutup ---------- */',CEK+'\n/* ---------- Penutup ---------- */')
open(P,'w').write(s);print('ok')
