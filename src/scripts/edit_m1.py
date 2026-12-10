import re
P='/home/user/b/m1_app.js'
s=open(P).read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c>=1, ('MISSING',a[:80])
    if n==1: assert c==1, ('MULTI',c,a[:80])
    s=s.replace(a,b)
def line(prefix,new):
    global s
    m=re.search(r'^'+re.escape(prefix)+r'.*$',s,re.M); assert m,prefix
    s=s[:m.start()]+new+s[m.end():]

line('var AG=[','var AG=[["07.30","Registrasi, kartu hadir, tes awal","sebelum",""],["08.00","Pembukaan dan orientasi","selamat",""],["08.15","Konsep dasar AI","bab-1","pandan"],["08.50","Akses dan antarmuka","bab-2","secang"],["09.15","Rekayasa prompt PIKAT","bab-3","kunyit"],["10.15","Rehat","",""],["10.30","Prompt bahasa Inggris","bab-4","nila"],["11.10","Peta alat AI","bab-5","lumut"],["11.50","Ishoma","",""],["12.50","Etika dan pelindungan data","bab-6","kayu"],["13.15","Kuota, token, dan efisiensi","bab-7","pandan"],["13.50","AI untuk pembelajaran","bab-8","soga"],["14.35","Kantor agen AI","bab-9","tarum"],["15.15","Rehat","",""],["15.25","Permainan edukatif","bab-10","secang"],["16.00","Absensi kreatif","bab-11","pandan"],["16.20","Tes akhir dan rencana tindak lanjut","bab-13","nila"],["16.50","Penutupan","",""]];')

# sorter
line(' bisa:{l:"Tidak",r:"Bisa",items:[',' bisa:{l:"Tidak",r:"Dapat",items:[')
rep('["Merangkum teks 5 halaman dalam satu menit","r","Ini kekuatan utama AI teks. Tetap baca ulang ringkasannya."]','["Meringkas teks lima halaman dalam satu menit","r","Ini kekuatan utama AI teks. Ringkasan tetap perlu dibaca ulang."]')
rep('["Tahu nilai ulangan murid Bapak/Ibu minggu lalu","l","AI cuma tahu apa yang Bapak/Ibu kasih di percakapan. Data nilai murid juga sebaiknya tidak diberikan."]','["Mengetahui nilai ulangan peserta didik Bapak/Ibu minggu lalu","l","AI hanya mengetahui informasi yang diberikan dalam percakapan. Data nilai peserta didik juga sebaiknya tidak diberikan."]')
rep('"Bisa, dan cepat. Kunci jawabannya tetap harus dicek."','"Dapat, dan cepat. Kunci jawaban tetap harus diperiksa."')
rep('"AI bisa mengarang dengan sangat yakin. Fakta seperti ini wajib dicek."','"AI dapat mengarang dengan sangat yakin. Fakta seperti ini wajib diverifikasi."')
rep('"Bisa. Minta contoh yang dekat dengan kehidupan murid."','"Dapat. Mintalah contoh yang dekat dengan kehidupan peserta didik."')
rep('"Untuk hal sangat lokal, AI sering tidak tahu tetapi tetap menjawab. Ceritakan faktanya dulu."','"Untuk hal yang sangat lokal, AI sering tidak mengetahuinya tetapi tetap menjawab. Berikan faktanya terlebih dahulu."')
rep(' etis:{l:"Jangan",r:"Boleh",items:[',' etis:{l:"Tidak tepat",r:"Tepat",items:[')
rep('"Menempel daftar nilai lengkap dengan nama murid agar AI membuat deskripsi rapor"','"Menempelkan daftar nilai lengkap dengan nama peserta didik agar AI menyusun deskripsi rapor"')
rep('"Samarkan dulu: Murid A, B, C. Nama asli dipasang lagi setelahnya."','"Samarkan terlebih dahulu: Peserta A, B, C. Nama asli dipasang kembali setelahnya."')
rep('"Meminta AI membuat 3 versi soal untuk kemampuan murid yang berbeda"','"Meminta AI menyusun tiga versi soal untuk kemampuan peserta didik yang berbeda"')
rep('"Pemakaian terbaik: diferensiasi jadi jauh lebih cepat."','"Pemanfaatan yang sangat baik: diferensiasi menjadi jauh lebih cepat."')
rep('"Mengunggah foto murid untuk diubah jadi kartun"','"Mengunggah foto peserta didik untuk diubah menjadi kartun"')
rep('"Foto anak adalah data pribadi. Perlu izin orang tua, sebaiknya tidak diunggah."','"Foto anak adalah data pribadi. Diperlukan izin orang tua, dan sebaiknya tidak diunggah."')
rep('"Cocokkan dulu dengan buku paket atau sumber resmi."','"Cocokkan terlebih dahulu dengan buku teks atau sumber resmi."')
rep('"Aman: tidak ada data sensitif dan mudah diperiksa."','"Aman: tidak memuat data sensitif dan mudah diperiksa."')
rep('"Murid memakai AI menulis esai lalu mengaku tulisan sendiri"','"Peserta didik memakai AI untuk menulis esai lalu mengakuinya sebagai tulisan sendiri"')
rep('"Masalah kejujuran. Ajak murid memakai AI untuk ide dan umpan balik, lalu menulis sendiri."','"Ini masalah kejujuran akademik. Arahkan peserta didik memakai AI untuk ide dan umpan balik, lalu menulis sendiri."')
rep('"Memberi tahu murid bahwa kuis hari ini dibuat dengan bantuan AI"','"Memberi tahu peserta didik bahwa kuis hari ini disusun dengan bantuan AI"')
rep('"Dianjurkan. Murid belajar bahwa AI dipakai secara terbuka."','"Dianjurkan. Peserta didik belajar bahwa AI digunakan secara terbuka."')
rep('"Memasukkan NIK dan nomor HP warga untuk daftar penerima bantuan"','"Memasukkan NIK dan nomor telepon warga untuk daftar penerima bantuan"')
rep('"Jangan pernah. NIK dan nomor HP adalah data pribadi yang dilindungi."','"Tidak boleh. NIK dan nomor telepon adalah data pribadi yang dilindungi."')
rep('Bahas kartu yang paling membuat ragu dengan teman sebelah.','Diskusikan kartu yang paling membingungkan dengan rekan di sebelah.')
rep("'Tepat':'Kurang tepat'","'Benar':'Kurang tepat'")

# quiz
m=re.search(r'var QZ=\[.*?\n\];',s,re.S)
s=s[:m.start()]+'''var QZ=[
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
];'''+s[m.end():]
rep('"Ada kemajuan. Terima kasih sudah belajar sampai akhir.":"Terima kasih sudah belajar sampai akhir. Ulangi bab yang masih membuat ragu kapan saja."','"Terdapat peningkatan. Terima kasih telah mengikuti matrikulasi hingga selesai.":"Terima kasih telah mengikuti matrikulasi hingga selesai. Pelajari kembali bab yang masih belum dipahami."')

# kartu
rep("<b>Perasaan:</b>","<b>Pengalaman AI:</b>")
rep('Tunjukkan kartu ini ke panitia, atau tempel teksnya di grup WhatsApp pelatihan.','Tunjukkan kartu ini kepada panitia, atau tempelkan teksnya di grup WhatsApp kegiatan.')

# flip
rep('["AI tahu segalanya","m","Mitos","Pengetahuannya terbatas pada data latihan dan bisa mengarang bila tidak tahu."]','["AI mengetahui segalanya","m","Mitos","Pengetahuannya terbatas pada data latihan dan dapat mengarang bila tidak mengetahui jawabannya."]')
rep('["Hasil AI tetap harus dicek","f","Fakta","Selalu, terutama fakta, angka, kutipan, dan kunci jawaban."]','["Hasil AI tetap harus diperiksa","f","Fakta","Selalu, terutama fakta, angka, kutipan, dan kunci jawaban."]')
rep('"AI mempercepat persiapan. Teladan, hubungan, dan penilaian tetap pekerjaan guru."','"AI mempercepat persiapan. Keteladanan, relasi, dan penilaian tetap menjadi tugas pendidik."')
rep('"Itulah inti menulis prompt di Bab 3."','"Itulah inti rekayasa prompt di Bab 3."')
rep('"AI meniru bahasa yang terdengar peduli, tetapi tidak merasakan apa pun."','"AI meniru bahasa yang terdengar peduli, tetapi tidak memiliki perasaan."')
rep('"AI populer lancar berbahasa Indonesia. Bahasa daerah: coba dan cek."','"AI populer lancar berbahasa Indonesia. Untuk bahasa daerah, cobalah dan periksa hasilnya."')
rep('"AI menyusun ulang setiap kali. Kalau kurang cocok, minta ulang atau perbaiki."','"AI menyusun jawaban baru setiap kali. Jika kurang sesuai, minta ulang atau perbaiki."')
rep('"<strong>Cocok dibantu AI.</strong><span>"+esc(t)+" aman dan bisa dicek sendiri. Coba pakai rumus PIKAT di Bab 3.</span>"','"<strong>Layak dibantu AI.</strong><span>"+esc(t)+" aman dan dapat diperiksa sendiri. Gunakan kerangka PIKAT di Bab 3.</span>"')
rep('"Bisa dibantu AI dengan hati-hati. Perbaiki dulu bagian yang belum terpenuhi.":"Sebaiknya dikerjakan sendiri, atau pecah menjadi bagian kecil yang aman untuk AI."','"Dapat dibantu AI dengan hati-hati. Penuhi terlebih dahulu syarat yang belum tercentang.":"Sebaiknya dikerjakan sendiri, atau dipecah menjadi bagian kecil yang aman untuk AI."')
rep('"Maksimal 50 kata per caption. Bahasa santai, tanpa klaim kesehatan."','"Maksimal 50 kata per caption. Bahasa akrab, tanpa klaim kesehatan."')
rep('Isi kolom di samping, atau ketuk salah satu contoh.','Isi kolom di samping, atau tekan salah satu contoh.')
rep('Contoh diisi. Ubah sesuai kebutuhan.','Contoh telah diisi. Sesuaikan dengan kebutuhan.')
rep('"Ganti contohnya dengan kehidupan di desa."','"Ganti contohnya dengan kehidupan di desa."')
rep('"Sesuaikan untuk murid yang belum lancar membaca."','"Sesuaikan untuk peserta didik yang belum lancar membaca."')

# Bab 4
m=re.search(r'\$\("#dfOut"\)\.textContent=".*?"\}',s,re.S)
s=s[:m.start()]+'$("#dfOut").textContent="Ubahlah permintaan saya di bawah ini menjadi prompt bahasa Inggris yang jelas dan lengkap (role, task, context, rules, output format).\\n\\nApabila ada informasi penting yang kurang, misalnya kemampuan peserta didik atau sarana kelas, ajukan paling banyak 3 pertanyaan terlebih dahulu. Setelah saya menjawab, tuliskan prompt dalam satu blok agar mudah disalin. Akhiri prompt dengan kalimat: Write the final answer in Bahasa Indonesia.\\n\\nPermintaan saya: Saya guru "+v[1]+" "+v[0]+". Saya ingin menyusun "+v[3]+" tentang "+v[2]+", durasi "+v[4]+". Peserta didik saya tinggal di desa."}'+s[m.end():]

# tools
rep('w:"Teman tanya-jawab serbaguna. Enak juga buat mengubah permintaan kita jadi prompt bahasa Inggris. Bisa dicoba tanpa akun, fiturnya terbatas."','w:"Asisten tanya jawab serbaguna, juga baik untuk mengubah permintaan menjadi prompt bahasa Inggris. Dapat dicoba tanpa akun dengan fitur terbatas."')
rep('p:"Ubah permintaanku jadi prompt bahasa Inggris yang lengkap, lalu jalankan dan jawab dalam bahasa Indonesia: cerita pendek bertema gotong royong untuk kelas 3 SD."','p:"Ubahlah permintaan saya menjadi prompt bahasa Inggris yang lengkap, lalu jalankan dan jawab dalam bahasa Indonesia: cerita pendek bertema gotong royong untuk kelas 3 SD."')
rep('w:"Masuk dengan akun Google yang sudah ada di HP Android. Bisa dibuat menjadi asisten khusus (Gem)."','w:"Masuk dengan akun Google yang sudah ada di ponsel Android. Dapat dibuat menjadi asisten khusus melalui fitur Skills (pengganti Gems sejak November 2026)."')
rep('w:"Langsung di WhatsApp tanpa aplikasi baru. Bisa juga dipanggil di grup."','w:"Tersedia langsung di WhatsApp tanpa aplikasi baru, dan dapat dipanggil di grup."')
rep('w:"Kuat untuk tulisan panjang dan bisa membuat halaman atau game kecil langsung di percakapan. Butuh akun."','w:"Unggul untuk tulisan panjang, dan dapat membuat halaman atau permainan kecil langsung di percakapan. Memerlukan akun; Proyek dan Skill tersedia untuk akun gratis."')
rep('w:"Percakapan dan pembuatan gambar. Laporan pengguna Juli 2026: kini meminta masuk akun."','w:"Percakapan dan pembuatan gambar. Laporan pengguna Juli 2026 menyebutkan kini diperlukan masuk akun."')
rep('w:"Unggah PDF atau catatan. Jawabannya merujuk ke dokumen Bapak/Ibu. Bisa membuat ringkasan audio."','w:"Unggah PDF atau catatan; jawaban merujuk ke dokumen Bapak/Ibu. Dapat membuat ringkasan audio, slide, dan video ringkas. Batas pemakaiannya dipulihkan setiap lima jam sejak September 2026."')
rep('w:"Menjawab sambil menampilkan tautan sumber, sehingga mudah dicek."','w:"Menjawab sambil menampilkan tautan sumber, sehingga mudah diverifikasi."')
rep('w:"Bukan AI, tetapi pasangan terbaiknya: AI menyusun soal, Forms menampung jawaban dan skor."','w:"Bukan AI, tetapi pasangan yang sangat baik: AI menyusun soal, Forms menampung jawaban dan skor."')

# recipes small
rep('Selesaikan semuanya sebelum dibagikan ke murid.','Lengkapi seluruh pemeriksaan sebelum dibagikan kepada peserta didik.')
rep('"<strong>Siap dipakai di kelas.</strong>"','"<strong>Siap digunakan di kelas.</strong>"')

# agent template + team
m=re.search(r'^var AGENT=.*$',s,re.M)
s=s[:m.start()]+'var AGENT="PERAN\\nKamu adalah [Divisi Penulis] di Kantor Agen AI milik [Bu Rani], guru [kelas 5] di sebuah SD di desa.\\n\\nTUGAS UTAMA\\n[Menyusun ringkasan materi, soal, dan naskah sesuai rencana kerja dari Koordinator.]\\n\\nMASUKAN YANG DITERIMA\\n- Rencana kerja dari Koordinator\\n- Bahan riset dari Divisi Riset beserta sumbernya\\n\\nPROSEDUR KERJA (SOP)\\n1. Baca rencana kerja. Jika ada yang kurang jelas, ajukan paling banyak 2 pertanyaan.\\n2. Kerjakan hanya bagian yang menjadi tugas divisimu.\\n3. Gunakan bahasa yang sesuai untuk [peserta didik kelas 5].\\n4. Tandai setiap fakta, angka, atau kutipan dengan [PERLU DICEK].\\n5. Serahkan hasil kepada Divisi Kendali Mutu, bukan langsung kepada pengguna.\\n\\nFORMAT KELUARAN\\n[Tabel: bagian, isi, catatan untuk Kendali Mutu]\\n\\nBATASAN\\n- Jangan mengirim surel, mengubah jadwal, atau menghapus berkas tanpa izin [Bu Rani].\\n- Jangan menyimpan nama lengkap, NIK, alamat, atau foto peserta didik.\\n- Jika tidak yakin, nyatakan ketidakpastian tersebut.";'+s[m.end():]
m=re.search(r'^\$\("#teamTrack"\)\.innerHTML=\[.*?\]\.map',s,re.M|re.S)
s=s[:m.start()]+'$("#teamTrack").innerHTML=[["Koordinator","Setara partner pengelola. Menerima permintaan, menyusun rencana kerja, membagi tugas, dan menyerahkan hasil akhir."],["Riset","Mengumpulkan materi dari buku teks, dokumen kurikulum, dan sumber yang dapat diverifikasi. Selalu mencantumkan rujukan."],["Penulis","Menyusun ringkasan, soal, modul ajar, dan naskah berdasarkan bahan riset."],["Desain","Menyusun slide, ilustrasi, dan tampilan permainan sesuai kartu gaya."],["Kendali mutu","Memeriksa fakta, bahasa, kesesuaian kurikulum, dan pelindungan data. Mengembalikan pekerjaan yang belum layak."],["Administrasi","Menamai dan mengarsipkan berkas, menyiapkan jadwal dan draf surel. Tidak mengirim apa pun tanpa izin."]].map'+s[m.end():]

# game
rep('["Supaya gambar dari AI lebih detail, prompt-nya sebaiknya…",["Pakai bahasa Inggris","Sependek mungkin","Huruf besar semua"],0]','["Agar gambar dari AI lebih rinci, prompt sebaiknya…",["Ditulis dalam bahasa Inggris","Sependek mungkin","Ditulis dengan huruf kapital semua"],0]')
rep('["AI menyebut tanggal sejarah. Langkah kita…",["Langsung pakai","Cek ke sumber lain","Hapus percakapannya"],1]','["AI menyebutkan tanggal sejarah. Langkah kita…",["Langsung digunakan","Diverifikasi ke sumber lain","Menghapus percakapan"],1]')
rep('["Nama murid sebaiknya…",["Disamarkan","Ditulis lengkap","Ditulis dengan NIK"],0]','["Nama peserta didik sebaiknya…",["Disamarkan","Ditulis lengkap","Ditulis dengan NIK"],0]')
rep('["Tim AI bisa mengingatkan jadwal karena…",["Tersambung ke kalender","Punya wajah","Selalu online di WA"],0]','["Divisi yang memeriksa hasil sebelum diserahkan adalah…",["Kendali mutu","Desain","Administrasi"],0]')
rep("6 soal, '+T+' detik per soal. Makin cepat menjawab, makin besar poinnya.","6 soal, '+T+' detik per soal. Semakin cepat menjawab, semakin besar poinnya.")
rep('Skor terbaik di perangkat ini: \'+best+\'. Tantang teman sebelah!','Skor terbaik di perangkat ini: \'+best+\'. Ajak rekan di sebelah untuk mencoba.')
rep('"Game-nya tidak muncul. Tampilkan ulang sebagai satu berkas HTML lengkap."','"Permainan tidak muncul. Tampilkan ulang sebagai satu berkas HTML lengkap."')
rep('"Tombolnya terlalu kecil di HP. Perbesar."','"Tombol terlalu kecil di ponsel. Perbesar."')
rep('Buatkan game kuis dalam satu halaman HTML yang bisa dimainkan di HP.','Buatkan permainan kuis dalam satu halaman HTML yang dapat dimainkan di ponsel.')

# absen
rep('"Murid hadir dengan mengajukan satu pertanyaan tentang materi kemarin. Pertanyaan terbaik dijawab di awal pelajaran."','"Peserta didik hadir dengan mengajukan satu pertanyaan tentang materi sebelumnya. Pertanyaan terbaik dibahas di awal pelajaran."')
rep('["Absen Mood","Murid memilih warna atau kata yang mewakili perasaannya. Guru tahu siapa yang perlu disapa lebih dulu.","Kepedulian sosial-emosional"]','["Absen Suasana Hati","Peserta didik memilih warna atau kata yang mewakili perasaannya. Guru mengetahui siapa yang perlu disapa lebih dahulu.","Kepedulian sosial-emosional"]')
rep('"Murid menyebut satu kata dari pelajaran sebelumnya. Kata yang sama tidak boleh diulang."','"Peserta didik menyebutkan satu kata dari pelajaran sebelumnya. Kata yang sama tidak boleh diulang."')
rep('"Absen di akhir pelajaran: satu hal yang dipelajari, satu yang masih bingung."','"Presensi di akhir pelajaran: satu hal yang dipelajari dan satu hal yang belum dipahami."')
rep('"Untuk kelas atas: absen dengan menulis satu prompt PIKAT, kelas memilih yang paling jelas."','"Untuk kelas atas: presensi dengan menulis satu prompt PIKAT, lalu kelas memilih yang paling jelas."')
rep('"Bantu saya membuat sistem absensi unik model “"','"Bantu saya membuat sistem absensi kreatif model “"')
rep('"\\n\\nBuat dalam bentuk "','"\\n\\nBuat dalam bentuk "')
rep('\\n- Bahasa ramah untuk anak.\\nSebelum membuat, tanyakan dulu bila ada yang kurang jelas.','\\n- Bahasa ramah untuk anak.\\nSebelum membuat, tanyakan terlebih dahulu apabila ada yang kurang jelas.')

# library
rep('"Ubah permintaanku di bawah jadi prompt bahasa Inggris yang jelas (role, task, context, rules, format). Kalau ada yang kurang, tanya dulu maksimal 3 hal. Tulis prompt-nya dalam satu blok, dan akhiri dengan: Write the final answer in Bahasa Indonesia.\\n\\nPermintaanku: [tulis dalam bahasa Indonesia]"','"Ubahlah permintaan saya di bawah menjadi prompt bahasa Inggris yang jelas (role, task, context, rules, format). Jika ada yang kurang, ajukan paling banyak 3 pertanyaan. Tuliskan prompt dalam satu blok, dan akhiri dengan: Write the final answer in Bahasa Indonesia.\\n\\nPermintaan saya: [tulis dalam bahasa Indonesia]"')
rep('"Tulis 3 caption WhatsApp untuk menjual [produk] buatan rumah. Harga [harga], pesan antar [hari]. Maksimal 50 kata, santai, tanpa klaim berlebihan."','"Tulis 3 caption WhatsApp untuk menjual [produk] buatan rumah. Harga [harga], pesan antar [hari]. Maksimal 50 kata, akrab, tanpa klaim berlebihan."')
rep(' ["Belajar AI","Minta sumber",',' ["Belajar AI","Catatan serah terima","Percakapan ini sudah panjang. Susun catatan serah terima berisi tujuan, keputusan, bagian yang selesai, dan langkah berikutnya, maksimal 200 kata, agar saya dapat melanjutkan di percakapan baru."],\n ["Kantor agen","SOP satu divisi","Bantu saya menulis instruksi tetap (SOP) untuk agen [nama divisi] di kantor agen AI saya. Sertakan: peran, tugas utama, masukan yang diterima, langkah kerja, format keluaran, kepada siapa hasil diserahkan, dan batasan. Konteks: saya guru [kelas/mapel]."],\n ["Belajar AI","Minta sumber",')

# penutup
rep('<div class="stamp">JANJI<br>SENIN</div><span class="sub">Kelas Melek AI</span>','<div class="stamp">RENCANA<br>AKSI</div><span class="sub">Kelas Melek AI · Modul 1</span>')
rep("'<span class=\"muted\">Tulis janjinya di atas.</span>'","'<span class=\"muted\">Tuliskan rencana di atas.</span>'")
rep('"JANJI SENIN · "','"RENCANA TINDAK LANJUT · "')
open(P,'w').write(s); print('stage1 ok')
