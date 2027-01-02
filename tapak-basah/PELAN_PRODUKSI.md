# TAPAK BASAH: Pelan Produksi (02:00, 9:16)

Filem seram pendek yang diilhamkan oleh hantu air Korea, *Mul Gwisin*.
Trek utama ialah voice over ElevenLabs yang dibekalkan (`assets/vo.mp3`, 120.02 s).
Semua potongan di bawah mengikut bacaan sebenar suara itu.
Pemasaan setiap frasa diukur dengan pengesanan senyap (ffmpeg silencedetect), bukan dianggar.

| Perkara | Nilai |
|---|---|
| Durasi | 02:00.0 (120 s, 3600 bingkai @ 30 fps) |
| Nisbah / resolusi | 9:16, 1080 × 1920 |
| Audio | VO asal + bunyi bilik dan kesan bunyi halus, -14 LUFS, puncak ≤ -1.5 dBTP |
| Sari kata | BM, pendek, dibakar ke dalam video, ditambah fail `.srt` berasingan |
| Fail sumber | `score.js` (masa), `song.js` (bunyi), `film*.js` (gambar) |

> **Nota jujur tentang gaya.** Skrip meminta animasi 3D realistik. Alat penjana video AI (Runway) tidak dapat disambung dalam sesi ini.
> Jadi video yang dieksport ialah animasi **2.5D bergaya, dilukis dengan kod**: koridor, tangga dan kamera dalam perspektif 3D ringkas, watak dalam gaya ilustrasi.
> Prompt visual dalam bahagian 4 ditulis untuk alat 3D atau AI (Runway, Kling, Veo, Blender dan lain-lain) jika anda mahu menjana semula setiap syot secara fotorealistik.
> Pemasaan dalam storyboard ini boleh digunakan terus.

---

## 1. Bible watak dan rupa (kekal sama di semua babak)

**Pengawal ("aku")**
- Wanita dewasa Korea, awal 30-an.
- Rambut hitam diikat sanggul rendah, dengan beberapa helai terlepas di dahi kiri.
- Jaket keselamatan biru gelap (#1A2740) dengan kemeja berkolar kelabu-biru pucat (#CFD6DF).
- Wajah letih, tanpa solekan, kening sedikit terangkat kerana takut.

**Kakak**
- Budak perempuan Korea, kira-kira 10 tahun, sama seperti dalam gambar kelas.
- Rambut hitam potongan bob berponi. Dalam pantulan (S4–S5) rambutnya basah dan melekat pada muka, jadi wajahnya tidak pernah jelas.
- Blaus putih berkolar bulat (#EEF0F2), pinafore biru tua (#1E2A4A) dan tanda nama putih.

**Aku waktu kecil** (imbas kembali)
- Budak perempuan kira-kira 7 tahun, rambut ekor kuda dengan sepit merah.

**Lencana** (objek penghubung: gambar → anak tangga → pantulan)
- Pin enamel bulat, bingkai emas (#C9A24A), latar merah (#A3202C).
- Bunga lima kelopak putih (#F4EFE6) dengan tengah emas (#E8C15A).
- Dipakai di dada kiri pinafore.

**Lokasi**
- Sekolah rendah lama di Korea, binaan konkrit era 90-an, waktu malam.
- Koridor panjang dengan jubin terrazzo kotak-kotak kelabu-hijau dan pintu gelangsar kayu bertanda "3학년 1반" / "3학년 2반".
- Lampu kalimantang kebiruan; satu tiub berkelip dan satu malap.
- Papan keluar hijau "비상구". Pintu bilik pengawal bertanda "경비실".

**Palet**
- Masa kini: biru-teal sejuk, hitam lembap.
- Imbas kembali: senja jingga-ungu yang pudar.
- Tiada warna terang selain lencana dan cawan merah.

**Larangan**
- Tiada gore dan tiada mayat.
- Wajah makhluk tidak pernah ditunjuk; ia hanya siluet, jari dan rambut.
- Tiada muzik kuat, tiada visual gelombang audio dan tiada jumpscare.
- Seram datang daripada jeda dan gerakan kecil.

---

## 2. Storyboard (masa sebenar dalam video yang dieksport)

| # | Masa | Syot | Narasi (VO) | Visual | Kamera | Bunyi |
|---|---|---|---|---|---|---|
| **S1** | | **KORIDOR KOSONG** | | | | |
| 1 | 00:00.0–00:08.6 | Monitor CCTV di meja | "Malam tu, dekat sebuah sekolah lama di Korea, aku nampak tapak kaki basah muncul dalam rakaman kamera keselamatan." | Bilik pengawal gelap. Monitor CAM 03 menunjukkan koridor kosong. Ada buku log, pen dan cawan merah. Tapak kaki basah tanpa kasut mula muncul dari hujung koridor (00:02.8). | Tolak masuk perlahan, 1.0× → 1.2× | Dengung kipas dan bunyi kalimantang |
| 2 | 00:08.6–00:14.4 | CCTV penuh skrin | "Satu demi satu, dari hujung koridor sampai ke depan bilik pengawal." | Tapak kaki muncul setiap 0.5 s menghala ke pintu 경비실. Tapak terakhir berhenti tepat di depan pintu (00:14.1). OSD: CAM 03 / 1F 복도 / REC / cap masa. | Zum sangat perlahan, 1.02× → 1.08×; grain dan scanline | **Satu** bunyi tapak kaki basah pada 00:14.1 |
| 3 | 00:14.4–00:19.0 | POV pengawal | "Aku jenguk keluar. Jubin kering. Tak ada sesiapa." | Pintu dibuka. Koridor sebenar terang, jubin **kering** dan tiada tapak kaki. Satu tiub lampu berkelip. | Kamera tangan menjenguk keluar, pandang kiri lalu ke hujung | Dengung koridor lebih kuat semasa pintu terbuka |
| 4 | 00:19.0–00:23.9 | Monitor CAM 04, tombol | "Bila aku pandang monitor semula, tombol pintu dah mula berpusing." | Feed CAM 04 menunjukkan pintu 경비실 dari luar. Tombol tembaga berpusing perlahan (00:21.85–00:23.7). Dua tapak basah di lantai. | Tolak masuk, 1.0× → 1.35× | Geseran logam halus |
| **S2** | | **GAMBAR DARI BAWAH PINTU** | | | | |
| 5 | 00:23.9–00:26.1 | Selak pintu (dalam) | "Aku terus kunci pintu." | Tangan berlengan jaket biru menolak selak besi hingga masuk (00:25.78). Tombol dalam masih berpusing. | Close-up statik, goyang tangan kecil | Klik selak |
| 6 | 00:26.1–00:28.8 | Monitor CAM 04 | "Pada skrin, tombol tu berhenti." | Tombol bergegar dua kali (00:26.9, 00:27.35) kemudian **diam** (00:27.9). | Statik dan menekan | Gegaran, kemudian senyap |
| 7 | 00:28.8–00:32.9 | Paras lantai, bawah pintu | "Tapi dekat bawah pintu, ada benda putih terselit." | Jalur cahaya di bawah pintu. Bayang dua kaki lalu lalu hilang. Sekeping gambar putih menyelinap masuk (00:31.05–00:32.75) dan meninggalkan jejak basah. | Kamera rendah di lantai, dolly sangat perlahan | Geseran kertas basah |
| 8 | 00:32.9–00:49.3 | Gambar kelas (insert) | "Sekeping gambar kelas, basah separuh. Di belakangnya tertulis, 'Jangan biar dia kira sampai habis.' Aku terbalikkan gambar tu. Seorang budak perempuan di barisan depan pakai lencana yang sama dengan lencana kakak aku." | Gambar diangkat (00:33.25). Bahagian belakang basah dengan tulisan tangan yang kabur, kemudian **fokus** (00:38.2–00:38.8) sebagai lapisan teks. Diterbalikkan (00:41.9). Gambar kelas lama dengan kesan air di separuh kanan. Kamera menolak ke kakak di barisan depan (00:45.9), kemudian ke **lencana** (00:48.4). | Rangka-kunci: angkat → tolak ke tulisan → terbalik → tolak ke kakak → tolak ke lencana (5×) dengan DOF | Kertas dibalik ("fwip") |
| **S3** | | **PERMAINAN YANG TAK HABIS** (imbas kembali) | | | | |
| 9 | 00:49.3–00:53.9 | Anak tangga ke takungan | "Kakak lemas dekat takungan belakang sekolah dua puluh tahun dulu." | *Dissolve* 0.7 s. Anak tangga konkrit turun ke takungan air pada waktu senja. Rumah pangsa jauh di seberang. | Turun perlahan menyusuri anak tangga | Angin; dengung bilik hilang |
| 10 | 00:53.9–00:56.3 | Tiang, dua beradik | "Hari tu, kami main sorok-sorok." | Si kecil (ekor kuda) menutup mata di tiang. Kakak menoleh sekali lalu berlari turun anak tangga. | Lebar, statik | Angin |
| 11 | 00:56.3–00:59.8 | Si kecil mengira | "Aku dah kira sampai sembilan bila aku dengar dia jatuh." | Dari belakang: dahi di lengan pada tiang, sepit rambut merah. | Close-up dari belakang, tolak perlahan | Angin |
| 12 | 00:59.8–01:02.4 | Riak air | "Aku tak pernah sebut sepuluh." | **Tiada lemas ditunjukkan.** Hanya riak bulat di air tenang. | Statik | **Satu** percikan jauh pada 00:59.85 |
| 13 | 01:02.4–01:06.6 | Lencana di anak tangga | "Sejak tu, bila rindu, aku selalu tertanya." | Makro: lencana yang sama tertinggal di anak tangga basah, dijilat air. *Match* dengan lencana dalam gambar. | Makro statik, cahaya senja | Air berdesir |
| 14 | 01:06.6–01:11.5 | Air tenang | "Kalau aku sambung kira, adakah dia akan keluar dari tempat dia menyorok?" | Permukaan takungan menjadi gelap. Satu riak muncul sendiri (01:10.1). | Tolak sangat perlahan | Angin pudar, dengung bilik kembali |
| **S4** | | **SUARA BERPINDAH** | | | | |
| 15 | 01:11.5–01:19.3 | Pembesar suara monitor | "Dari pembesar suara monitor, aku dengar suara budak. Satu… dua… tiga." | *Dissolve* 0.8 s. Sudut monitor dengan gril pembesar suara dan LED. Feed CCTV tersentak setiap kali nombor disebut. | Close-up statik pada gril | Kiraan diproses seperti keluar dari speaker kecil |
| 16 | 01:19.3–01:22.7 | Plag dicabut | "Aku cabut kabelnya. Suara tu tak berhenti." | Tangan merentap plag (01:20.88). Lampu suis merah padam dan bilik jadi gelap. | Statik, kabel berayun | Klik cabut; dengung monitor berhenti |
| 17 | 01:22.7–01:48.2 | Pantulan skrin gelap | "Kini bunyinya datang dari belakang kerusi aku. Empat… lima… enam. Dalam pantulan monitor yang dah gelap, aku nampak rambut kakak melekat pada mukanya. Tapi ada tangan lain atas bahu dia. Tujuh… lapan… sembilan. Kakak letak jari di bibir. Kepala di belakangnya senget, menunggu aku sambung." | Skrin hitam memantulkan wajah pengawal. **Kakak** muncul perlahan di belakang kerusi (01:29.3–01:32.2) dengan rambut basah melekat di muka, dan lencana berkilat. Tangan **asing** berjari panjang turun dari gelap ke bahunya (01:35.95) dan mencengkam pada setiap nombor 7-8-9. **S5:** kakak meletak jari di bibir (01:42.4). Siluet kepala di tingkap pintu **senget** (01:44.6–01:47.4). Titisan air dari hujung rambut. | Tarik dari skrin ke **belakang bahu** pengawal (01:23–01:28.6), kemudian tolak perlahan ke dalam kaca (01:29–01:48) | Kiraan 4-5-6 **berpindah ke belakang** (Haas + gema) tanpa menenggelamkan narasi |
| **S5** | | **JANGAN JAWAB** | | | | |
| 18 | 01:48.2–01:59.0 | Wajah pengawal | "Aku tahan nafas. Dalam gelap, benda tu cuba sekali lagi. Kali ni, ia guna suara aku waktu kecil. 'Kak… dah boleh keluar?'" | Pengawal menahan nafas (01:48.3). Mata bergerak ke kiri lalu kanan. Gigilan semakin kuat. Air mata bergenang (01:57.4). Dia **tidak menjawab**. | Tolak sangat perlahan, 1.0× → 1.16× | **Dengung dihentikan pada 01:56.78**, sebelum bisikan terakhir |
| 19 | 01:59.0–02:00.0 | Hitam | (hujung audio) | Potong ke hitam; wajah makhluk tidak pernah ditunjuk. | — | Senyap hingga audio tamat |

---

## 3. Arah kamera ringkas

- **S1:** gerakan sangat perlahan. CCTV statik dengan zum mikro. Satu-satunya kamera tangan ialah POV menjenguk keluar.
- **S2:** close-up objek: selak, tombol, gambar. Fokus tulisan tangan dan lencana dibuat dengan pengalihan fokus, bukan potongan.
- **S3:** lensa lebih lebar, cahaya senja pudar, potongan lebih panjang. Kamera tidak pernah masuk ke air.
- **S4:** kamera bergerak dari monitor ke belakang bahu (syot 17) supaya ruang bunyi turut "berpindah" ke belakang.
- **S5:** tahan pada wajah. Tiada potongan cepat. Potongan terakhir ke hitam ialah "jumpscare" yang tidak berlaku.

---

## 4. Prompt visual setiap syot (untuk penjanaan 3D/AI fotorealistik)

Gunakan **awalan gaya** ini pada setiap prompt supaya rupa kekal konsisten:

> *Photoreal 3D animation, cinematic, vertical 9:16, old 1990s Korean elementary school at night, cold bluish fluorescent light, teal-grey palette, deep shadows, subtle film grain, slow restrained camera, quiet horror, no gore, no monster face.*

Rujukan watak (tampal apabila watak muncul):
- **GUARD:** *Korean woman early 30s, black hair in a low bun with loose strands over the left brow, dark navy security jacket over a pale grey-blue collared shirt, tired eyes, no makeup.*
- **SISTER:** *Korean girl about 10, black bob with bangs, white round-collar blouse, navy pinafore, white name tag, round enamel badge on the left chest (gold rim, red field, white five-petal flower, gold centre).*
- **LITTLE ME:** *Korean girl about 7, ponytail with a red hair clip, white t-shirt.*

1. **Monitor:** *A guard room desk at night, a CRT-style CCTV monitor showing an empty school corridor labelled "CAM 03 1F 복도", open logbook, pen, red mug; wet barefoot prints begin to appear on the corridor floor in the feed; slow push-in.*
2. **CCTV penuh:** *Full-frame grainy black-and-white-teal CCTV of a long school corridor with checkered terrazzo floor, wooden sliding classroom doors; wet barefoot footprints appear one at a time walking toward the camera, stopping at a door labelled "경비실"; timestamp and REC overlay.*
3. **POV:** *First-person view opening a door into the real corridor, fluorescent tubes, one flickering, the tiles completely dry, nobody there; handheld lean out, look left then down the hall.*
4. **Tombol (CAM 04):** *CCTV feed looking at the outside of a door marked "경비실", a brass door knob slowly turning by itself, two wet footprints on the floor below; slow push-in.*
5. **Selak:** *Close-up inside a door, GUARD's hand in a navy sleeve sliding a steel barrel bolt shut, the inside knob still turning.*
6. **Tombol berhenti:** *Same CCTV feed, the knob rattles twice, then stops completely still.*
7. **Bawah pintu:** *Floor-level shot of the light gap under a door, a shadow of two bare feet passes, an old white photograph slides in under the door leaving a thin wet trail.*
8. **Gambar:** *GUARD's hands lift a half-wet old class photo; the back shows wet handwriting "Jangan biar dia kira sampai habis." coming into focus; flip to the front: a faded 1990s Korean class photo, water damage on one half; push in to a girl in the front row (SISTER) and then to her badge.*
9. **Anak tangga:** *Flashback, dusk, warm faded colours: concrete steps descending into a still reservoir behind a school, distant apartment blocks; slow descending camera.*
10. **Sorok-sorok:** *LITTLE ME covers her eyes against a concrete post; SISTER glances back and runs down the steps toward the water; wide, still.*
11. **Mengira:** *From behind: LITTLE ME with forehead on her raised arm against the post, red hair clip, counting.*
12. **Riak:** *Still reservoir at dusk, concentric ripples spreading from one point, nobody visible.*
13. **Lencana:** *Macro: the same enamel badge lying on a wet concrete step, water lapping at it, dusk light.*
14. **Air tenang:** *The reservoir surface darkening, a single ripple forms on its own; very slow push-in.*
15. **Pembesar suara:** *Close-up of a CCTV monitor's speaker grille and green LED in a dark guard room, the feed above glitching in time with a child's counting.*
16. **Plag:** *GUARD's hand yanks a plug from a power strip, the red switch light dies, the room falls dark, the cable swings.*
17. **Pantulan:** *Over-the-shoulder of GUARD (out of focus, back of head, low bun) facing a switched-off monitor; in the black glass: her own dim reflection, behind her chair SISTER with wet hair plastered over her face, a pale over-long hand with too-long fingers resting on SISTER's shoulder from the darkness above, SISTER raises one finger to her lips, behind them a silhouetted head in a frosted door window slowly tilts sideways; slow pull-back then slow push into the glass; water drips from hair tips.*
18. **Wajah:** *Close-up of GUARD's face lit by faint cold side light, holding her breath, eyes shifting, trembling, a tear forming; she does not answer; very slow push-in.*
19. **Hitam:** *Cut to black.*

---

## 5. Reka bunyi (di bawah narasi)

| Masa | Bunyi |
|---|---|
| 00:00–00:49 | Dengung kipas, buzz kalimantang 120 Hz dan desing monitor, sangat perlahan (bilik) |
| 00:14.1 | Satu tapak kaki basah |
| 00:14.4–00:19.0 | Dengung koridor lebih kuat (pintu terbuka) |
| 00:21.85–00:23.7 | Geseran tombol |
| 00:25.78 | Klik selak |
| 00:26.9, 00:27.35 | Gegaran tombol, kemudian senyap |
| 00:31.05–00:32.75 | Geseran kertas basah |
| 00:33.25, 00:41.9 | Kertas diangkat dan dibalik |
| 00:49–01:12 | Angin senja; dengung bilik dipudarkan |
| 00:59.85 | Satu percikan jauh dengan gema |
| 01:02.45 | Air berdesir di anak tangga |
| 01:11–01:19 | VO kiraan "Satu… dua… tiga" diproses seperti dari pembesar suara monitor (jalur 520–3100 Hz) |
| 01:20.88 | Klik cabut plag; desing monitor berhenti |
| 01:26–01:29 | VO kiraan "Empat… lima… enam" dipindah ke belakang (Haas 16 ms + gema), narasi masih jelas |
| 01:38–01:42 | Kiraan "Tujuh… lapan… sembilan" dengan sedikit ruang |
| 01:35, 01:44, 01:48 | Titisan air |
| **01:56.78** | **Dengung bilik berhenti mendadak** sebelum bisikan terakhir |
| 01:59–02:00 | Hitam dan senyap hingga audio tamat |

Tiada muzik. Kekuatan akhir ialah -14 LUFS (sesuai untuk Reels, TikTok dan Shorts).

---

## 6. Sari kata

- Sari kata BM pendek dibakar ke dalam video dalam zon selamat 9:16 (di atas kawasan butang platform). Ia dipecah mengikut frasa VO sebenar.
- Kiraan (Satu… dua… tiga…) muncul perkataan demi perkataan, dalam gaya bisikan.
- Baris tulisan tangan "Jangan biar dia kira sampai habis." **tidak** diberi sari kata kerana ia sudah dipaparkan pada gambar sebagai lapisan teks.
- Fail sari kata berasingan: `out/tapak-basah.srt`.

---

## 7. Cara render semula

```bash
cd tapak-basah
node song.js                     # bunyi -> out/music.wav (-14 LUFS)
node engine/render.js video      # 3600 bingkai -> out/video.mp4
node engine/render.js mux        # -> out/tapak-basah.mp4 (H.264 + AAC)
node engine/render.js check      # helaian kenalan + kekuatan bunyi
node engine/render.js srt        # -> fail sari kata
```

Semua masa (potongan, bunyi, kesan) disimpan di satu tempat sahaja: `score.js`.
