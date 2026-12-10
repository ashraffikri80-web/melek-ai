import re,sys
P='/home/user/b/m2_app.js'
s=open(P,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt:
        print('COUNT',n,'for',old[:90]);sys.exit(1)
    s=s.replace(old,new)
def blk(a,b,new):
    global s
    i=s.find(a); j=s.find(b,i+1)
    if i<0 or j<0: print('BLK MISSING',a[:60],'|',b[:60]); sys.exit(1)
    s=s[:i]+new+s[j:]

# ---------- FLOW ----------
blk('var FLOW=[','(function(){var f=$("#flow")',r'''var FLOW=[["Referensi","Kumpulkan 3–5 contoh gaya dari Pinterest, Behance, atau templat Canva/Powtoon dalam satu folder proyek.","bab-2"],
 ["Kartu gaya","Rumuskan selera visual menjadi kartu gaya: gaya, palet warna, suasana, dan sasaran. Kartu ini dilampirkan pada setiap brief.","bab-2"],
 ["Brief","Tuliskan brief produksi: produk, sasaran, tujuan pembelajaran, dan gaya. Brief diserahkan kepada Koordinator kantor produksi.","bab-4"],
 ["Produksi","Divisi kantor menyusun naskah, visual, video, kursus mikro, permainan, atau absensi secara bertahap.","bab-5"],
 ["Kendali mutu","Divisi Kendali Mutu menilai hasil dengan kriteria tertulis. Pendidik memeriksa ketepatan materi dan memberi keputusan akhir.","bab-4"],
 ["Ekspor","Simpan dengan format yang sesuai tujuan: WhatsApp, YouTube, proyektor, atau cetak.","bab-11"],
 ["Arsip","Simpan referensi, brief, prompt, berkas mentah, dan hasil akhir sebagai satu paket produksi yang dapat digunakan kembali.","bab-12"]];
''')
rep('''<a class="ui small" href="#'+s[2]+'">Lihat babnya →</a>''','''<a class="ui small" href="#'+s[2]+'">Buka bab terkait →</a>''')

# ---------- mutu ----------
blk('(function(){var L=["Isinya sudah saya cek sendiri','/* ---------- Bab 2: sumber referensi',r'''(function(){var L=["Isi materi telah saya periksa sendiri; tidak ada fakta karangan.","Satu layar memuat satu gagasan.","Warna berasal dari satu palet, maksimal empat warna.","Tulisan terbaca dari bangku paling belakang dan dari layar ponsel.","Gambar menjelaskan materi, bukan sekadar hiasan.","Ada bagian yang mengajak peserta didik aktif.","Bahasa sesuai usia peserta didik.","Telah diuji di ponsel sebelum dibagikan."];
  var box=$("#mutu"),st=store.get("mutu",[]);box.innerHTML=L.map(function(t,i){return '<label><input type="checkbox" data-i="'+i+'"'+(st.indexOf(i)>-1?" checked":"")+'><span>'+esc(t)+'</span></label>'}).join("");
  function u(){var on=$$("input",box).filter(function(x){return x.checked}).map(function(x){return +x.dataset.i});store.set("mutu",on);var n=on.length,o=$("#mutuOut");
    o.className="fb "+(n>=7?"ok":(n>=4?"":"no"));o.innerHTML='<span class="big-num">'+n+'/8</span><strong>'+(n===8?"Layak tayang dan siap dibagikan.":n>=6?"Hampir layak. Lengkapi butir yang belum dicentang.":n>=3?"Masih pada tingkat 2. Terapkan kartu gaya pada Bab 2.":"Tahap awal. Gunakan daftar ini sebagai panduan perbaikan.")+'</strong><span>Gunakan daftar ini setiap kali sebelum membagikan bahan kepada peserta didik.</span>'}
  box.addEventListener("change",u);u()})();

''')

# ---------- srcList ----------
blk(' ["Pinterest","c-secang"','],function(s){return \'<div class="srcc',r''' ["Pinterest","c-secang","Papan inspirasi","Paling praktis untuk mengumpulkan gaya. Buat papan per proyek (dapat diatur rahasia), lalu cari dengan kata kunci gaya dan topik."],
 ["Behance","c-langit","Proyek desainer","Portofolio desainer profesional, sering disertai proses kerja dan style frame video. Cocok untuk mencari standar tinggi."],
 ["Dribbble","c-lumut","Potongan desain","Ikon, karakter, tampilan aplikasi, dan permainan. Sesuai untuk referensi tampilan permainan dan absensi."],
 ["Powtoon","c-kunyit","Gaya video animasi","Galeri templat untuk memahami ritme video penjelasan: papan tulis, kartun, infografis. Tersedia paket gratis dengan batasan."],
 ["Canva","c-daun","Templat siap sunting","Ribuan templat presentasi, video, dan poster. Canva untuk Pendidikan gratis bagi pendidik yang lolos verifikasi."],
 ["Freepik dan sejenisnya","c-kayu","Ilustrasi vektor","Banyak ilustrasi flat. Sebagian gratis dengan syarat mencantumkan sumber. Baca lisensinya sebelum digunakan."]
''')
rep('Akrab dan santai.','Terkesan akrab dan tidak kaku.')
rep('Langsung terasa “game”.','Langsung bernuansa permainan.')

# ---------- video CUE + quiz ----------
blk('CUE=[[0.3,5.8',' QT=28.05;',r'''CUE=[[0.3,5.8,"Pernahkah kalian bertanya, mengapa hampir semua daun berwarna hijau?"],[6.2,10.6,"Halo, anak-anak! Saya Bu Rani. Hari ini kita akan mengungkap rahasia daun."],[10.8,15.8,"Di dalam daun terdapat zat hijau yang bernama klorofil."],
  [16.2,21.8,"Klorofil berfungsi menangkap cahaya matahari."],[22,27.8,"Dengan air dari akar dan udara, daun membuat makanannya sendiri."],
  [28.4,33,"Padi di sawah juga melakukan hal yang sama."],[33.2,37.8,"Semakin cukup cahayanya, semakin hijau dan subur padinya."],[38.2,42.8,"Jadi, ingat tiga hal: klorofil, cahaya matahari, dan dapur daun."],[43,46,"Tugas kalian: amati tiga daun di halaman sekolah."]],
''')
rep('$("#vqm",qv).textContent="Betul! Lanjut ya…"','$("#vqm",qv).textContent="Benar! Video dilanjutkan…"')
rep('"Belum tepat. Ingat-ingat lagi kata Bu Rani tadi."','"Belum tepat. Ingat kembali penjelasan Bu Rani."')
rep('Klorofil ini tugasnya menangkap sinar matahari.</text>','Klorofil berfungsi menangkap cahaya matahari.</text>')
rep('Pernah kepikiran nggak, kenapa daun hijau?</text>','Mengapa daun berwarna hijau?</text>')
rep('Kenapa ya daun warnanya hijau?</span>','Mengapa daun berwarna hijau?</span>')
rep('<b>Pemanasan: \'+esc(Q[0])','<b>Pemanasan: \'+esc(Q[0])')

# ---------- remove pipe deck ----------
blk('/* ---------- Bab 4: jalur produksi ----------','/* ---------- Bab 4: perakit naskah',"")

# ---------- vOut ----------
blk('    $("#vOut").textContent=','  ids.forEach(function(s){$(s).addEventListener("input",u);$(s).addEventListener("change",u)});document.addEventListener("kg",u);u()})();\n\n/* ---------- Bab 4: alat video',r'''    $("#vOut").textContent="PERAN\nKamu adalah Divisi Penulis Naskah di kantor produksi konten pembelajaran. Saya pendidik "+v[1]+".\n\nTUGAS\nSusun naskah video "+dur+" tentang \""+v[0]+"\". Pembawa materi: "+v[3]+". Format "+v[4]+".\n\nSTRUKTUR\n1. Pemantik (0–10 detik): pertanyaan atau peristiwa yang menimbulkan rasa ingin tahu\n2. Tujuan: \"Setelah menonton video ini, kalian dapat …\"\n3. Penjelasan: satu konsep, kalimat pendek\n4. Contoh dekat: "+(v[5]||"kehidupan di desa")+"\n5. Satu jeda pertanyaan dengan waktu berpikir 5 detik\n6. Penutup: ringkasan tiga poin dan satu tugas kecil\n\nATURAN BAHASA\nBahasa Indonesia yang baik, hangat, dan mudah dipahami peserta didik. Kalimat maksimal 12 kata. Jelaskan setiap istilah baru. Tempo narasi sekitar 130 kata per menit.\n\nKELUARAN\nTampilkan sebagai TABEL papan cerita dengan kolom: no. adegan | waktu | narasi | visual | teks layar (maks. 6 kata) | jenis bidikan | catatan suara/musik"+(vert?" | posisi teks (aman dari tepi atas dan bawah)":"")+".\nGaya visual untuk kolom visual: "+gayaKalimat()+".\nDi bawah tabel, tuliskan daftar aset yang perlu dibuat oleh Divisi Desain Visual.\n\nSebelum menulis, ajukan maksimal 2 pertanyaan tentang peserta didik saya. Setelah naskah selesai, serahkan kepada Kendali Mutu untuk diperiksa."}
''')

# ---------- toolList ----------
blk(' ["HeyGen","Avatar AI dari naskah"','],function(s){return \'<div class="tlc"><h4>\'+s[0]+\'</h4><div class="k"><span>Jenis',r''' ["HeyGen","Avatar AI dari naskah","Hingga 3 video per bulan, maksimal 1 menit, dengan watermark. Kuota dapat berbeda per negara.","Ratusan avatar siap pakai, avatar dari diri sendiri, lebih dari 30 bahasa."],
 ["Synthesia","Avatar AI dari naskah","Paket Basic gratis: 10 menit video per bulan, 9 avatar, dengan watermark.","Starter mulai US$19/bulan, atau US$14/bulan dengan pembayaran tahunan."],
 ["Google Vids","Penyunting video dengan AI dari Google","Akun Google pribadi: membuat dan menyunting video, termasuk kuota bulanan fitur AI (halaman bantuan Google per 10 Des 2026 menyebut 50 kredit, 60 detik klip video AI, dan 6 avatar AI per bulan).","Kuota akun pribadi berbeda dengan paket Google AI berbayar. Angka sering berubah; periksa halaman bantuan sebelum digunakan."],
 ["CapCut","Penyunting video","Gratis dengan kredit AI terbatas. Ekspor bawaan 720p, dapat lebih tinggi tergantung perangkat. Pada pengujian November 2026, teks otomatis dan avatar AI berlabel Pro.","Pro sekitar US$19,99/bulan."],
 ["Canva","Desain, presentasi, video","Canva untuk Pendidikan gratis bagi pendidik yang lolos verifikasi, termasuk banyak fitur premium dan alat AI.","Unggul untuk visual, templat video, dan perakitan video sederhana."],
 ["Powtoon","Video animasi penjelasan","Tersedia paket gratis dengan watermark dan batasan ekspor.","Unggul pada gaya kartun, papan tulis, dan infografis bergerak."]
''')
rep('<span class="tag v">cek ulang sebelum dipakai</span>','<span class="tag v">periksa ulang sebelum digunakan</span>')

# ---------- game sample texts (for students; slight polish) ----------
rep('Pak Tani butuh bantuan! Hitung berapa bagian sawah yang sudah dipanen (yang kuning). 3 level, 3 nyawa.','Bantu Pak Tani! Tentukan berapa bagian sawah yang sudah dipanen (petak kuning). Tiga level, tiga nyawa.')
rep('"Sawah Pak Tani beres dipanen!":"Yah, nyawanya habis"','"Sawah Pak Tani selesai dipanen!":"Nyawa habis. Ayo coba lagi!"')
rep("Level '+lv+' beres!","Level '+lv+' selesai!")

# ---------- MEK/gOut ----------
rep('["Kuis berwaktu","Jawab cepat, skor & kombo"]','["Kuis berwaktu","Jawab cepat, skor dan kombo"]')
i=s.find('var lines=["Kamu desainer game edukasi'); j=s.find('if($("#gLevel").checked)',i)
s=s[:i]+r'''var lines=["PERAN","Kamu adalah Divisi Pengembang Interaktif di kantor produksi konten pembelajaran.","","TUGAS","Buat permainan "+MEK[mi][0].toLowerCase()+" ("+MEK[mi][1].toLowerCase()+") dalam SATU berkas HTML yang langsung berjalan di ponsel tanpa koneksi internet.","","Materi: "+v("#gMapel")+", untuk "+v("#gKelas")+".","Cerita/misi: "+v("#gTema")+". Tampilkan misi di layar judul.","Gaya visual: "+gayaDari($("#gGaya").value)+".","","KETENTUAN WAJIB","- Layar judul dengan tombol Mulai yang besar","- Umpan balik langsung setiap jawaban: warna dan penjelasan satu kalimat"];
    '''+s[j:]
rep('lines.push("- Skor, bintang 1–3, dan layar akhir yang enak di-screenshot");','lines.push("- Skor, bintang 1–3, dan layar akhir yang rapi untuk ditangkap layar");')
rep('lines.push("- Efek suara sederhana (dibuat dengan kode, tanpa file), ada tombol matikan suara");','lines.push("- Efek suara sederhana (dibuat dengan kode, tanpa berkas), dengan tombol untuk mematikan suara");')
rep('lines.push("- Mode Guru (PIN 1234) untuk mengganti soal lewat kotak teks, format: soal | jawaban benar | salah1 | salah2");','lines.push("- Mode Guru (PIN 1234) untuk mengganti soal melalui kotak teks, format: soal | jawaban benar | salah1 | salah2");')
rep('lines.push("- Tombol minimal 48px, huruf besar, tidak perlu menggulir saat main","","Isi dulu dengan 12 soal yang benar dan sesuai kelas. Gambar dibuat dengan SVG atau CSS, jangan pakai gambar dari internet.","Setelah selesai, jelaskan dalam 3 kalimat cara memakainya.");',
    'lines.push("- Tombol minimal 48px, huruf besar, tanpa perlu menggulir saat bermain","","Isi dengan 12 soal yang benar dan sesuai jenjang. Gambar dibuat dengan SVG atau CSS, tanpa gambar dari internet.","Setelah selesai, jelaskan cara penggunaannya dalam 3 kalimat, lalu serahkan kepada Kendali Mutu untuk diuji.");')

# ---------- polish ----------
blk(' ["Tampilan","Ubah tampilannya mengikuti','],function(s,i){return \'<article class="card"><span class="sub">Poles',r''' ["Tampilan","Ubah tampilan permainan mengikuti gambar referensi terlampir dan kartu gaya berikut: [tempel kartu gaya]. Isi soal dan cara bermain jangan diubah."],
 ["Layar judul","Tambahkan layar judul: nama permainan berukuran besar, misi dalam satu kalimat, tombol Mulai yang besar, dan ilustrasi kecil sesuai gaya."],
 ["Umpan balik","Setiap jawaban benar: tombol menjadi hijau, bunyi \"ting\", dan angka skor bertambah dengan animasi. Jawaban salah: tombol merah, layar bergetar ringan, lalu tampilkan penjelasan satu kalimat."],
 ["Penghargaan","Di akhir setiap level, tampilkan 1–3 bintang dan lencana dengan nama peserta didik. Buat layar akhir yang rapi untuk ditangkap layar."],
 ["Ponsel peserta didik","Pastikan nyaman di ponsel berlayar kecil dan ponsel lama: tombol minimal 48px, huruf besar, tanpa menggulir, tetap berjalan tanpa internet."],
 ["Uji Kendali Mutu","Berperanlah sebagai Divisi Kendali Mutu. Mainkan permainan ini dalam pikiran sebagai peserta didik [kelas 3]. Apakah ada soal yang kuncinya salah, ambigu, atau terlalu sulit? Sebutkan terlebih dahulu, jangan langsung diubah."]
''')

# ---------- absensi ----------
rep("Sapa mereka duluan, ya.","Sapa mereka terlebih dahulu.")
blk('var ABI=[["Absen Petualang"','cards("#abIdeas",ABI',r'''var ABI=[["Absen Petualang","Peserta didik memilih avatar, mengisi perasaan, menjawab soal pemanasan, lalu tampil di dinding kelas. Ada bintang untuk kehadiran beruntun.","Peserta didik merasa diperhatikan setiap pagi."],
 ["Absen Misi Harian","Setelah absen, peserta didik menerima kartu misi kecil secara acak, misalnya “sapa teman yang jarang kamu ajak bicara”.","Membangun iklim kelas, bukan sekadar mencatat kehadiran."],
 ["Absen Mood Meter","Peserta didik memilih warna perasaannya. Pendidik segera mengetahui siapa yang perlu didampingi hari itu.","Pemeriksaan kesejahteraan dalam 30 detik."],
 ["Absen Tiket Masuk","Kehadiran dicatat dengan menjawab satu soal materi kemarin.","Sekaligus asesmen diagnostik singkat."],
 ["Absen Sawah Kelas","Setiap kehadiran menanam satu petak. Sawah kelas makin menguning menjelang akhir semester.","Tujuan bersama; seluruh kelas ikut menjaga kehadiran."],
 ["Absen Roda Giliran","Setelah semua hadir, roda acak memilih 3 peserta didik untuk bercerita selama 1 menit.","Melatih keberanian berbicara secara adil."],
 ["Absen QR dan Formulir","Peserta didik memindai QR di pintu dan mengisi 3 pertanyaan. Rekap otomatis di Google Sheets.","Sesuai untuk kelas atas, SMP, dan SMA yang memiliki ponsel."],
 ["Absen Tebak Gambar","Setiap pagi tersedia satu gambar teka-teki buatan AI. Peserta didik absen sambil menuliskan tebakannya.","Membangkitkan rasa ingin tahu sebelum materi dimulai."]];
''')
rep("<b>Kenapa seru:</b>","<b>Manfaat:</b>")
i=s.find('$("#aOut").textContent='); j=s.find('  ["#aIde","#aKelas"',i)
s=s[:i]+r'''$("#aOut").textContent="PERAN\nKamu adalah Divisi Pengembang Interaktif yang memahami kebutuhan peserta didik. Buat \""+a[0]+"\" untuk "+$("#aKelas").value.trim()+".\n\nKONSEP\n"+a[1]+"\n\nBENTUK\n"+(sheet?"Daftar pertanyaan untuk Google Form (nama panggilan, pilihan perasaan, satu soal pemanasan), beserta rumus Google Sheets untuk rekap per hari dan per peserta didik. Jelaskan langkahnya secara bertahap karena saya belum terbiasa dengan rumus.":"SATU berkas HTML yang berjalan di ponsel atau laptop pendidik tanpa internet. Data disimpan di perangkat (localStorage). Sediakan Mode Guru untuk melihat rekap dan tombol unduh CSV.")+
    "\n\nKETENTUAN WAJIB\n- Satu peserta didik selesai absen dalam waktu kurang dari 1 menit\n- Tampilan: "+gayaDari($("#aGaya2").value)+"\n- Tombol dan tulisan besar, nyaman digunakan anak\n- Penghargaan kecil: bintang, lencana, atau ucapan yang bervariasi\n- Data perasaan hanya dapat dilihat pendidik\n- Hanya menggunakan nama panggilan, tanpa data pribadi lain\n\nSertakan 20 soal pemanasan untuk satu bulan yang sesuai jenjangnya."}
'''+s[j:]

# ---------- DEST ----------
rep('Untuk orang tua, cukup 720p biar hemat kuota.','Untuk orang tua, 720p sudah memadai dan lebih hemat kuota.')
rep('Unggah sebagai Tidak Publik (unlisted) kalau cuma untuk kelas.','Unggah sebagai Tidak Publik (unlisted) apabila hanya untuk kelas.')
rep('Jangan andalkan internet di kelas. Simpan file di laptop dan flashdisk. Coba putar sekali sebelum jam pelajaran.','Jangan bergantung pada internet di kelas. Simpan berkas di laptop dan flashdisk, lalu uji putar sebelum jam pelajaran.')
rep('Jauhkan teks dari tepi atas dan bawah, karena tertutup tombol aplikasi. Kalimat pertama harus langsung menarik.','Jauhkan teks dari tepi atas dan bawah karena tertutup tombol aplikasi. Kalimat pertama harus langsung menarik perhatian.')
rep('File game HTML tidak bisa dimainkan langsung dari Drive. Unggah ke hosting dulu lalu bagikan tautannya.','Berkas permainan HTML tidak dapat dimainkan langsung dari Drive. Unggah ke layanan hosting terlebih dahulu, lalu bagikan tautannya.')
rep('Hasil printer biasanya lebih gelap dari layar. Cetak satu lembar dulu untuk dicek.','Hasil cetak biasanya lebih gelap daripada layar. Cetak satu lembar uji terlebih dahulu.')

# ---------- pro deck ----------
blk(' ["Simpan instruksi tetap","Gemini (Gems)','],function(s,i){return \'<article class="card"><span class="num">\'+(i+1)+\'</span><h4>\'+s[0]+\'</h4><p class="ui small">\'+esc(s[1])+\'</p>\'+(s[2]',r''' ["SOP tersimpan","Simpan instruksi tetap setiap divisi: Claude (Proyek dan Skill), Gemini (Skills, pengganti Gems sejak November 2026), ChatGPT (Proyek atau GPT). Kartu gaya dan aturan kelas cukup ditempel sekali.",true],
 ["Satu tahap, satu pesan","Brief → rencana kerja → naskah → papan cerita → aset → kuis. Periksa setiap keluaran sebelum lanjut ke tahap berikutnya."],
 ["Produksi borongan","Kerjakan pekerjaan sejenis sekaligus: empat naskah dalam satu sesi, lalu seluruh visual, lalu seluruh rekaman suara."],
 ["Templat kantor","Simpan proyek pertama yang berhasil sebagai templat: pembuka, penutup, label bawah, palet warna, dan format brief."],
 ["Gerbang mutu","Kendali Mutu menilai dengan rubrik tertulis dan memutuskan LOLOS atau DIKEMBALIKAN, lengkap dengan divisi yang harus memperbaiki."],
 ["Uji coba terbatas","Sebelum digunakan satu kelas, uji kepada 2–3 peserta didik dan amati reaksi mereka."],
 ["Kantor bersama KKG/MGMP","Bagi peran divisi antaranggota KKG/MGMP dengan folder bersama yang mengikuti struktur paket produksi."],
 ["Catat waktu dan kuota","Catat durasi dan kuota setiap produksi. Data ini menunjukkan tahap yang perlu dibuatkan templat atau dialihkan ke model ringan."]
''')
rep('\'<span class="tag v">cek ulang</span>\':""','\'<span class="tag v">dicek 10 Des 2026</span>\':""')

# ---------- rubrik ----------
rep('var R=["Isi benar dan pas untuk kelasnya","Gaya konsisten dengan kartu gaya","Jelas dan enak dilihat di HP","Bikin murid aktif (bertanya, main, memilih)","Diekspor dengan format yang tepat","Tersimpan sebagai paket produksi"]',
    'var R=["Isi benar dan sesuai jenjang","Gaya konsisten dengan kartu gaya","Jelas dan nyaman dilihat di ponsel","Mengaktifkan peserta didik (bertanya, bermain, memilih)","Lolos gerbang Kendali Mutu dan diekspor dengan format tepat","Tersimpan sebagai paket produksi"]')
rep('(!done?"Isi semua baris dulu ya.":t>=16?"Mantap, ini sudah tangga 4. Pamerkan!":t>=12?"Bagus. Pilih baris dengan nilai 1 atau 2, perbaiki satu dulu.":"Masih banyak ruang. Ulangi alur studio dari langkah 2.")',
    '(!done?"Isi seluruh baris terlebih dahulu.":t>=16?"Sangat baik, sudah mencapai tingkat 4. Layak dipresentasikan.":t>=12?"Baik. Pilih baris bernilai 1 atau 2 dan perbaiki satu per satu.":"Masih perlu pengembangan. Ulangi alur produksi mulai dari brief.")')

# ---------- kursus mikro cOut ----------
i=s.find('$("#cOut").textContent='); j=s.find('  ["#cTopik","#cKelas"',i)
s=s[:i]+r'''$("#cOut").textContent="BRIEF UNTUK KOORDINATOR KANTOR PRODUKSI\nProduk: kursus mikro tentang \""+t+"\" untuk "+k+".\n\nALUR KERJA (berhenti dan minta persetujuan saya di setiap tanda ■)\n1. Riset dan Kurikulum: rumuskan satu tujuan pembelajaran dalam satu kalimat dan daftar konsep kunci beserta rujukannya ■\n2. Penulis Naskah: susun "+n+" potongan, masing-masing 3–5 menit, urut dari yang paling mudah. Setiap potongan berisi penjelasan singkat dengan contoh dari kehidupan di desa dan 2 soal cek pemahaman. Jika peserta didik salah, berikan petunjuk, bukan jawaban ■\n3. Desain Visual: satu ilustrasi atau diagram per potongan dengan gaya: "+gayaDari($("#cGaya").value)+"\n4. Pengembang Interaktif: rakit dalam bentuk berikut:\n"+bentuk+"\n5. Editor Bahasa: periksa ejaan dan keterbacaan sesuai usia\n6. Kendali Mutu: periksa kunci jawaban, kejelasan, dan kenyamanan di ponsel. Putuskan LOLOS atau DIKEMBALIKAN ■\n7. Arsip dan Distribusi: beri nama berkas sesuai pola paket produksi dan siapkan pesan pengantar untuk peserta didik (jangan dikirim)\n\nTutup kursus dengan tugas yang menghasilkan karya peserta didik sendiri. Tulisan dan tombol besar, nyaman digunakan anak.\n\nSebelum mulai, ajukan maksimal 2 pertanyaan yang belum jelas."}
'''+s[j:]
rep('html:"SATU file HTML yang enak dibuka di HP tanpa login dan tanpa internet setelah terbuka. Potongan berikutnya terkunci sampai 2 soal di potongan sebelumnya dijawab benar. Kemajuan disimpan di perangkat (localStorage). Di akhir muncul lencana dengan nama panggilan murid."',
    'html:"SATU berkas HTML yang nyaman dibuka di ponsel tanpa login dan tetap berjalan tanpa internet setelah terbuka. Potongan berikutnya terkunci sampai 2 soal pada potongan sebelumnya dijawab benar. Kemajuan disimpan di perangkat (localStorage). Di akhir muncul lencana dengan nama panggilan peserta didik."')
rep('kelas:"Bahan untuk Google Classroom: tiap potongan jadi satu Materi (judul, teks pengantar, tautan video yang perlu aku cari atau buat sendiri) plus satu Tugas Kuis berisi 2 soal. Tulis juga pengumuman pembuka untuk murid."',
    'kelas:"Bahan untuk Google Classroom: setiap potongan menjadi satu Materi (judul, teks pengantar, tautan video yang akan saya siapkan) dan satu Tugas Kuis berisi 2 soal. Sertakan pengumuman pembuka untuk peserta didik."')
rep('form:"Google Form berbagian: satu bagian per potongan, berisi penjelasan singkat dan 2 soal pilihan ganda dengan kunci dan nilai. Aktifkan mode kuis. Jelaskan langkah membuatnya pelan-pelan."',
    'form:"Google Form berbagian: satu bagian per potongan, berisi penjelasan singkat dan 2 soal pilihan ganda dengan kunci dan nilai. Aktifkan mode kuis. Jelaskan langkah pembuatannya secara bertahap."')
rep('"Betul!":"Belum tepat. Lihat lagi gambarnya, lalu coba pilihan lain."','"Benar!":"Belum tepat. Perhatikan kembali gambarnya, lalu coba pilihan lain."')
rep('toast("Kursus selesai, lencana didapat!")','toast("Kursus selesai. Lencana diperoleh!")')

# ---------- plugTools ----------
blk('  ["Claude",[["Konektor"','],function(t){return \'<div class="tlc"><h4>\'+t[0]',r'''  ["Claude",[["Konektor","Gmail, Google Calendar, dan Drive dapat disambungkan, termasuk pada akun gratis (periksa ulang)."],["Plugin dan Cowork","Plugin memaketkan skill, konektor, dan perintah. Cowork pada aplikasi desktop menjalankan subagen dan tugas terjadwal; periksa ketersediaan per paket."],["Instruksi tetap","Proyek (akun gratis hingga 5) dan Skill (semua paket, memerlukan eksekusi kode)."]]],
  ["Gemini",[["Konektor","Aplikasi terhubung Google: Gmail, Drive, Kalender, YouTube, Maps. Ketik @ lalu pilih aplikasinya (periksa ketersediaan di akun pribadi)."],["Jadwal","Tindakan terjadwal untuk pengingat rutin."],["Instruksi tetap","Skills, menggantikan Gems pribadi mulai November 2026; terbuka untuk pengguna gratis berusia 18 tahun ke atas."]]],
  ["ChatGPT",[["Konektor","Disebut Apps. Gmail dan Google Calendar tersedia; ketersediaan pada akun gratis perlu diperiksa ulang."],["Jadwal","Tugas terjadwal, dibuka untuk akun gratis sejak Agustus 2026."],["Instruksi tetap","GPT dan Proyek."]]],
  ["Meta AI",[["Konektor","Belum tersambung ke Gmail atau Drive."],["Kekuatan","Langsung di WhatsApp, sesuai untuk pertanyaan cepat dan pembuatan gambar."],["Instruksi tetap","Belum tersedia (periksa ulang)."]]]
''')

# ---------- gauge / mem ----------
rep('var K=[["Tanya jawab pendek, 20 kali",8,"💬"],["Bikin naskah video",6,"📝"],["Unggah buku PDF tebal",14,"📚"],["Bikin 10 gambar",28,"🖼️"],["Ulang gambar karena prompt kurang jelas, 10 kali",28,"🔁"],["Bikin video avatar 1 menit",45,"🎬"],["Percakapan super panjang, 150 pesan",18,"🧵"]]',
    'var K=[["Tanya jawab singkat, 20 kali",8,"💬"],["Menyusun naskah video",6,"📝"],["Mengunggah buku PDF tebal",14,"📚"],["Membuat 10 gambar",28,"🖼️"],["Mengulang gambar karena prompt kurang jelas, 10 kali",28,"🔁"],["Membuat video avatar 1 menit",45,"🎬"],["Percakapan sangat panjang, 150 pesan",18,"🧵"]]')
rep('(s>100?"Jatah habis sebelum selesai":(s>60?"Mepet":(s?"Aman":"Belum ada kegiatan")))','(s>100?"Kuota habis sebelum pekerjaan selesai":(s>60?"Mendekati batas":(s?"Aman":"Belum ada kegiatan")))')
rep('on[4]?"Mengulang gambar itu boros. Matangkan kalimat gaya dulu (Bab 3), sekali kirim langsung kena.":(on[5]&&s>60?"Video paling berat. Bereskan naskah di AI teks dulu, baru masuk ke alat video.":(on[6]?"Percakapan panjang bikin AI lambat dan mulai lupa. Minta catatan serah-terima, lalu mulai percakapan baru.":"Ketuk beberapa kegiatan untuk melihat jatahnya terpakai."))',
    'on[4]?"Mengulang gambar paling boros. Matangkan kalimat gaya terlebih dahulu (Bab 3) agar berhasil sejak percobaan pertama.":(on[5]&&s>60?"Video adalah pekerjaan terberat. Selesaikan naskah di AI teks terlebih dahulu, baru masuk ke alat video.":(on[6]?"Percakapan panjang membuat AI lambat dan mulai melupakan detail awal. Minta catatan serah terima, lalu buka percakapan baru.":"Ketuk beberapa kegiatan untuk melihat pemakaian kuota."))')
rep('var MS=["Kartu gaya: flat, kuning jagung, hijau daun","Kelas 4 SD, 28 murid","Tokoh: Si Padi pakai caping","Bikin adegan 1","Revisi warna langit","Bikin adegan 2","Tambah teks judul","Ganti latar sawah"]',
    'var MS=["Kartu gaya: flat, kuning jagung, hijau daun","Kelas 4 SD, 28 peserta didik","Tokoh: Si Padi bercaping","Buat adegan 1","Revisi warna langit","Buat adegan 2","Tambah teks judul","Ganti latar sawah"]')
rep('n<13?"<b>Masih ingat semua.</b> Kartu gaya di awal masih dipakai.":(n<26?"<b>Mulai kabur.</b> Detail di awal, termasuk kartu gaya, mulai kurang diperhatikan.":"<b>Saatnya pindah.</b> Minta catatan serah-terima, mulai percakapan baru.")',
    'n<13?"<b>Seluruh konteks masih diingat.</b> Kartu gaya di awal masih diterapkan.":(n<26?"<b>Mulai kabur.</b> Detail di awal, termasuk kartu gaya, mulai kurang diperhatikan.":"<b>Saatnya berpindah.</b> Minta catatan serah terima, lalu buka percakapan baru.")')

# ---------- demos ----------
rep('esc(emptyTxt||"Mau bikin apa hari ini?")','esc(emptyTxt||"Apa yang ingin dibuat hari ini?")')
rep('["Ketuk + lalu pilih 3 gambar referensi dari galeri."','["Ketuk + lalu pilih 3 gambar referensi dari galeri."')
rep('["Ketik permintaan bedah gaya. Jangan minta gambar dulu.",async function(A){await A.type("Aku lampirkan 3 gambar referensi. Jangan bikin gambar dulu ya. Bedah gayanya: warna (kode hex), bentuk, cahaya, komposisi, kesan. Lalu ringkas jadi satu kalimat gaya.",1)}]',
    '["Ketik permintaan analisis gaya. Jangan meminta gambar terlebih dahulu.",async function(A){await A.type("Saya lampirkan 3 gambar referensi. Jangan membuat gambar dulu. Analisis gayanya: warna (kode hex), bentuk, cahaya, komposisi, dan kesan. Lalu ringkas menjadi satu kalimat gaya.",1)}]')
rep('["AI menjelaskan gaya ketiga gambar.",async function(A){await A.ai([{p:"Ketiganya punya gaya yang mirip. Ini bedahannya:"}','["AI menguraikan gaya ketiga gambar.",async function(A){await A.ai([{p:"Ketiga gambar memiliki gaya yang serupa. Berikut analisisnya:"}')
rep('["Salin kalimat gayanya, simpan di catatan HP.",async function(A){await A.ai([{p:"Kalimat gaya untuk dipakai lagi:"}','["Salin kalimat gaya dan simpan dalam kartu gaya.",async function(A){await A.ai([{p:"Kalimat gaya untuk digunakan kembali:"}')
rep('["Tempel kalimat gaya, lalu minta lembar karakter maskot.",async function(A){await A.type("Pakai kalimat gaya ini: ilustrasi flat vektor, kuning jagung, hijau daun, krem… Bikin lembar karakter maskot Si Padi: anak 9 tahun, caping kecil, kaos kuning. Tampak depan, samping, dan ekspresi kaget.",1);await A.send()}]',
    '["Tempel kalimat gaya, lalu minta lembar karakter maskot.",async function(A){await A.type("Gunakan kalimat gaya ini: ilustrasi flat vektor, kuning jagung, hijau daun, krem… Buat lembar karakter maskot Si Padi: anak 9 tahun, caping kecil, kaus kuning. Tampak depan, samping, dan ekspresi terkejut.",1);await A.send()}]')
rep('["Tunggu gambarnya jadi.",async function(A){await A.ai([{p:"Ini lembar karakter Si Padi:"}','["Tunggu hingga gambar selesai.",async function(A){await A.ai([{p:"Berikut lembar karakter Si Padi:"}')
rep('["Simpan gambarnya. Unggah lagi setiap minta adegan baru.",async function(A){await A.click("attach");A.attachImgs([sv("0 0 120 120",padi("front"))]);await A.type("Si Padi sedang menyiram tanaman di kebun sekolah. Wajah, caping, dan baju harus sama persis dengan lembar karakter terlampir. Tanpa tulisan.",1);await A.send()}]',
    '["Simpan gambarnya. Lampirkan kembali setiap meminta adegan baru.",async function(A){await A.click("attach");A.attachImgs([sv("0 0 120 120",padi("front"))]);await A.type("Si Padi sedang menyiram tanaman di kebun sekolah. Wajah, caping, dan pakaian harus sama persis dengan lembar karakter terlampir. Tanpa tulisan.",1);await A.send()}]')
rep('["Tokohnya tetap sama di adegan baru.",async function(A){await A.ai([{img:PADI_SCENE}]);await A.chips(["Bikin versi pagi hari","Tambahkan teman Si Padi"])}]',
    '["Tokoh tetap konsisten pada adegan baru.",async function(A){await A.ai([{img:PADI_SCENE}]);await A.chips(["Buat versi pagi hari","Tambahkan teman Si Padi"])}]')
# naskah demo
blk(' naskah:{tabs:["Aplikasi AI"],html:chatScr("a","Aplikasi AI"),steps:[',' studio:{tabs:',r''' naskah:{tabs:["Divisi Penulis Naskah"],html:chatScr("a","Divisi Penulis Naskah"),steps:[
  ["Tempel prompt dari perakit naskah di atas.",async function(A){await A.fill("PERAN: Kamu adalah Divisi Penulis Naskah di kantor produksi konten pembelajaran. Saya pendidik kelas 4 SD. TUGAS: Susun naskah video 3 menit tentang \"mengapa daun berwarna hijau\"… Tampilkan sebagai TABEL papan cerita. Sebelum menulis, ajukan maksimal 2 pertanyaan.")}],
  ["Kirim. AI bertanya terlebih dahulu tentang peserta didik.",async function(A){await A.send();await A.ai([{p:"Baik. Sebelum menulis, saya perlu mengetahui dua hal:"},{ol:["Apakah peserta didik sudah mengenal istilah \"fotosintesis\"?","Jeda pertanyaan sebaiknya di tengah atau menjelang akhir video?"]}])}],
  ["Jawab dengan singkat.",async function(A){await A.type("Belum mengenal istilah itu. Jeda pertanyaan di tengah.");await A.send()}],
  ["Naskah tersusun sebagai tabel papan cerita.",async function(A){await A.ai([{table:[["No","Waktu","Narasi","Visual","Teks layar","Bidikan"],["1","0–6","Pernahkah kalian bertanya, mengapa daun berwarna hijau?","Daun besar bergoyang","Mengapa daun hijau?","Dekat"],["2","6–16","Halo, anak-anak! Saya Bu Rani…","Bu Rani dan daun","Rahasia daun","Setengah badan"],["3","16–28","Klorofil menangkap cahaya matahari…","Diagram dapur daun","Fotosintesis","Grafis penuh"],["4","28","Apa nama zat hijau di dalam daun?","Layar pertanyaan","Jeda bertanya","Grafis penuh"]]}]);await A.chips(["Serahkan ke Kendali Mutu","Persingkat menjadi 2 menit"])}],
  ["Serahkan kepada Kendali Mutu sebelum masuk produksi.",async function(A){await A.click("chip0");await A.fill("Berperanlah sebagai Divisi Kendali Mutu. Periksa naskah ini: ketepatan materi, keterbacaan untuk kelas 4, dan durasi. Putuskan LOLOS atau DIKEMBALIKAN.");await A.send();await A.ai([{p:"DIKEMBALIKAN ke Penulis Naskah: adegan 3 menyebut “klorofil” tanpa penjelasan sederhana. Tambahkan perumpamaan “zat hijau yang menangkap cahaya, seperti panel surya kecil”. Durasi total 2 menit 52 detik, sesuai."}])}]]},
''')
rep('["Tempel naskah, satu adegan satu paragraf.",async function(A){await A.fill("Pernah kepikiran nggak, kenapa hampir semua daun warnanya hijau?\\n\\nHalo! Saya Bu Rani. Hari ini kita bongkar rahasia daun, yuk.\\n\\nDi dalam daun ada zat hijau, namanya klorofil…","script")',
    '["Tempel naskah yang telah lolos Kendali Mutu, satu adegan satu paragraf.",async function(A){await A.fill("Pernahkah kalian bertanya, mengapa hampir semua daun berwarna hijau?\\n\\nHalo, anak-anak! Saya Bu Rani. Hari ini kita akan mengungkap rahasia daun.\\n\\nDi dalam daun terdapat zat hijau yang bernama klorofil…","script")')
rep('["Pilih avatar yang paling cocok dengan kelas."','["Pilih avatar yang paling sesuai dengan kelas."')
rep('["Pilih suara berbahasa Indonesia, coba dengarkan dulu."','["Pilih suara berbahasa Indonesia, lalu dengarkan contohnya."')
rep('["Ketuk Buat video, tunggu prosesnya."','["Ketuk Buat video dan tunggu prosesnya."')
rep('["Putar hasilnya. Cek gerak bibir dan pengucapan kata sulit."','["Putar hasilnya. Periksa gerak bibir dan pengucapan istilah sulit."')
rep('["Masukkan klip, urutkan sesuai storyboard."','["Masukkan klip dan urutkan sesuai papan cerita."')
rep('["Ketuk Teks otomatis, lalu cek ejaannya satu per satu."','["Ketuk Teks otomatis, lalu periksa ejaannya satu per satu."')
rep('["Tambahkan musik pelan, volume sekitar 10–15%."','["Tambahkan musik latar pelan, volume sekitar 10–15%."')
rep('["Putar dari awal untuk mengecek."','["Putar dari awal untuk pemeriksaan akhir."')
rep('["Versi pertama sudah jalan, tapi tampilannya polos."','["Versi pertama sudah berjalan, tetapi tampilannya masih polos."')
rep("""<div class="m u">Bikinkan game kuis pecahan untuk kelas 3 dengan misi membantu Pak Tani memanen sawah…</div><div class="m a"><span class="who">AI</span><p>Game-nya sudah jadi, coba di pratinjau.</p></div>""",
    """<div class="m u">Buat permainan kuis pecahan untuk kelas 3 dengan misi membantu Pak Tani memanen sawah…</div><div class="m a"><span class="who">AI</span><p>Permainan selesai. Silakan coba di panel pratinjau.</p></div>""")
rep('["Ketuk + lalu unggah screenshot referensi gaya."','["Ketuk + lalu unggah tangkapan layar referensi gaya."')
rep('["Minta ubah tampilannya saja. Isi soal jangan.",async function(A){await A.type("Ubah tampilan game mengikuti gambar referensi ini: flat, krem, hijau daun, kuning jagung, tombol bulat besar, ada gambar sawah di atas. Isi soal dan cara main jangan diubah.",1);await A.send()}]',
    '["Minta perubahan tampilan saja, tanpa mengubah isi soal.",async function(A){await A.type("Ubah tampilan permainan mengikuti gambar referensi ini: flat, krem, hijau daun, kuning jagung, tombol bulat besar, dengan gambar sawah di bagian atas. Isi soal dan cara bermain jangan diubah.",1);await A.send()}]')
rep('["AI memperbarui tampilannya.",async function(A){await A.ai([{p:"Sudah. Warnanya aku ambil dari referensi, tombolnya dibikin bulat dan besar, dan ada pemandangan sawah di atas. Soal tidak aku ubah."}]',
    '["AI memperbarui tampilannya.",async function(A){await A.ai([{p:"Tampilan telah diperbarui. Warna diambil dari referensi, tombol dibuat bulat dan besar, dan pemandangan sawah ditambahkan di bagian atas. Isi soal tidak diubah."}]')
rep('["Coba main lagi di pratinjau sebelum dibagikan."','["Uji kembali di pratinjau sebelum dibagikan."')
rep('<span>Isi sebelum bel masuk. Cukup nama panggilan.</span>','<span>Isi sebelum bel masuk. Cukup nama panggilan.</span>')
rep('["Bikin formulir baru, tambahkan 3 pertanyaan pendek."','["Buat formulir baru dan tambahkan 3 pertanyaan singkat."')
rep('["Ketuk Kirim, salin tautannya, jadikan QR."','["Ketuk Kirim, salin tautannya, lalu jadikan kode QR."')
rep('["Murid memindai QR di pintu kelas dan mengisi."','["Peserta didik memindai QR di pintu kelas dan mengisi formulir."')
rep('["Minta AI bikinkan rumus rekap, tempel di sel."','["Minta AI menyusun rumus rekap, lalu tempel di sel."')
rep('["Ketuk + lalu buka daftar konektor."','["Ketuk + lalu buka daftar konektor."')
rep('["Minta tolong seperti ke asisten.",async function(A){await A.type("Cek email minggu ini dari dinas dan kepala sekolah. Mana yang butuh tindakanku? Ringkas, kasih tenggatnya.",1);await A.send()}]',
    '["Sampaikan tugas kepada Divisi Arsip dan Distribusi.",async function(A){await A.type("Periksa surel minggu ini dari dinas dan kepala sekolah. Mana yang memerlukan tindakan saya? Ringkas beserta tenggatnya.",1);await A.send()}]')
rep('["AI membaca Gmail, lalu merangkum."','["AI membaca Gmail, lalu menyusun ringkasan."')
rep('{p:"Ada 3 yang butuh tindakan:"}','{p:"Ada 3 surel yang memerlukan tindakan:"}')
rep('{p:"Mau aku masukkan ke kalender dengan pengingat H-1?"}','{p:"Apakah perlu saya masukkan ke kalender dengan pengingat H-1?"}')
rep('await A.chips(["Ya, masukkan","Ubah dulu"])','await A.chips(["Ya, masukkan","Ubah terlebih dahulu"])')
rep('["Setujui. AI baru bertindak setelah diizinkan."','["Berikan persetujuan. AI hanya bertindak setelah diizinkan."')
rep('{p:"Beres. 3 acara masuk kalender, masing-masing dengan pengingat sehari sebelumnya. Mau aku buatkan draf balasan untuk kepala sekolah juga?"}','{p:"Selesai. Tiga acara telah masuk kalender, masing-masing dengan pengingat sehari sebelumnya. Apakah perlu disiapkan draf balasan untuk kepala sekolah?"}')
rep('["File berserakan? Bikin folder proyek dulu."','["Berkas masih tersebar. Buat folder proyek terlebih dahulu."')
rep('["Di dalamnya, bikin 5 subfolder paket produksi."','["Di dalamnya, buat 5 subfolder paket produksi."')
rep('["Ganti nama file pakai pola yang sama."','["Ganti nama berkas dengan pola penamaan yang sama."')
rep('["Pindahkan ke folder yang sesuai."','["Pindahkan ke folder yang sesuai."')
rep('["Tahun depan, cari saja: ketik “Daun-Hijau”."','["Tahun berikutnya, cukup cari: ketik “Daun-Hijau”."')

open(P,'w',encoding='utf-8').write(s)
print('ok edits')
