import { RoleId } from './robloxRoles';

export interface QuizQuestion {
  id: number;
  category: 'TEORI' | 'KASUS';
  /** Primary collaborating role alongside the Nurse & Patient (or NURSE/HD_NURSE directly for core nursing scenes) */
  role: Exclude<RoleId, 'PATIENT'>;
  sceneTitle: string;
  patientSpeech: string;
  nurseSpeech: string;
  question: string;
  options: [string, string, string, string, string];
  answerIndex: number;
  explanation: string;
  topicTag: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // BAGIAN A: 25 SOAL TEORI KEPERAWATAN PALIATIF & PATOFISIOLOGI ESRD (1–25)
  // =========================================================================
  {
    id: 1,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Ronde Perawat & Dokter Sp.PD-KGH',
    patientSpeech: '“Ns., hasil lab ginjal saya turun sejak 4 bulan lalu, apakah sudah termasuk kronis?”',
    nurseSpeech: '“Mari kita pastikan kriteria diagnosis KDOQI bersama dr. Hendra agar edukasinya tepat.”',
    question:
      '1. Menurut KDOQI, kelainan ginjal atau laju filtrasi glomerulus (LFG) kurang dari 60 mL/menit/1,73 m² dapat ditegakkan sebagai Penyakit Ginjal Kronis (PGK) apabila berlangsung selama:',
    options: ['1 bulan', '2 bulan', '3 bulan atau lebih', '6 bulan', '12 bulan'],
    answerIndex: 2,
    explanation:
      'Menurut KDOQI, PGK ditegakkan apabila kerusakan ginjal atau penurunan LFG < 60 mL/menit/1,73 m² berlangsung selama 3 bulan atau lebih, yang membedakannya dari cedera ginjal akut.',
    topicTag: 'Bab III · Kriteria KDOQI'
  },
  {
    id: 2,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Diskusi Penentuan Stadium PGK',
    patientSpeech: '“Nilai LFG saya 52 mL/menit/1,73 m² selama 4 bulan terakhir, saya di stadium berapa?”',
    nurseSpeech: '“Perawat membantu menjelaskan stadium KDOQI agar pasien memahami rencana pencegahan komplikasi.”',
    question:
      '2. Seorang pasien memiliki LFG 52 mL/menit/1,73 m² yang menetap lebih dari tiga bulan. Berdasarkan klasifikasi KDOQI, pasien tersebut berada pada:',
    options: ['Stadium 2', 'Stadium 3a', 'Stadium 3b', 'Stadium 4', 'Stadium 5'],
    answerIndex: 1,
    explanation:
      'Pada klasifikasi KDOQI, rentang LFG 45–59 mL/menit/1,73 m² adalah Stadium 3a (penurunan ringan sampai sedang), sedangkan 30–44 termasuk Stadium 3b.',
    topicTag: 'Bab III · Stadium KDOQI'
  },
  {
    id: 3,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Pengkajian Asam-Basa oleh Perawat',
    patientSpeech: '“Kenapa napas saya terasa cepat dan dalam seperti terengah-engah, Ns.?”',
    nurseSpeech: '“Kita evaluasi mekanisme asidosis metabolik yang memicu kompensasi pernapasan Kussmaul.”',
    question: '3. Penyebab utama asidosis metabolik pada Penyakit Ginjal Kronis (PGK) adalah:',
    options: [
      'Peningkatan ekskresi bikarbonat melalui urin secara fisiologis',
      'Tubulus ginjal tidak mampu mengekskresikan amonia dan ion H+ serta gagal mereabsorpsi bikarbonat',
      'Peningkatan sekresi aldosteron yang berlebihan',
      'Hiperventilasi kompensatorik akibat anemia',
      'Kehilangan natrium melalui diare kronis semata'
    ],
    answerIndex: 1,
    explanation:
      'Tubulus ginjal yang rusak tidak mampu mengekskresikan beban asam (ion H+ dan NH3) serta gagal mereabsorpsi bikarbonat (HCO3-), sehingga pH darah menurun dan memicu asidosis metabolik.',
    topicTag: 'Bab II · Fisiologi Nefron'
  },
  {
    id: 4,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Edukasi Fungsi Endokrin Ginjal (WET BREAD)',
    patientSpeech: '“Selain menyaring air kencing, hormon apa yang diproduksi ginjal, Ns.?”',
    nurseSpeech: '“Ingat mnemonik WET BREAD: salah satu huruf E berperan besar mencegah anemia pada pasien PGK.”',
    question:
      '4. Dalam kerangka fungsi fisiologis ginjal WET BREAD, hormon yang diproduksi oleh ginjal untuk merangsang pembentukan sel darah merah adalah:',
    options: ['Insulin', 'Glukagon', 'Hormon pertumbuhan', 'Eritropoietin', 'Kortisol'],
    answerIndex: 3,
    explanation:
      'Ginjal menjalankan fungsi endokrin dengan memproduksi eritropoietin (EPO) untuk merangsang eritropoiesis di sumsum tulang, selain renin dan aktivasi vitamin D (kalsitriol).',
    topicTag: 'Bab II · Kerangka WET BREAD'
  },
  {
    id: 5,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Pengkajian Hematologi oleh Perawat Paliatif',
    patientSpeech: '“Wajah saya tampak pucat dan badan cepat sekali lemas walau tidak bekerja berat.”',
    nurseSpeech: '“Konjungtiva tampak anemis—mari kita pahami akar penyebab anemia normositik normokromik pada PGK.”',
    question: '5. Anemia kronis pada pasien PGK terutama disebabkan oleh:',
    options: [
      'Defisiensi eritropoietin akibat kerusakan parenkim ginjal',
      'Peningkatan produksi sel darah merah di sumsum tulang',
      'Kelebihan kalsitriol dalam sirkulasi darah',
      'Hipertrofi kompensatorik nefron yang masih sehat',
      'Diet tinggi protein yang berlebihan'
    ],
    answerIndex: 0,
    explanation:
      'Kerusakan ginjal menurunkan sekresi hormon eritropoietin (EPO) disertai pemendekan umur eritrosit sehingga memicu anemia normositik normokromik.',
    topicTag: 'Bab IV · Jalur Pathway 3'
  },
  {
    id: 6,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Evaluasi Urinalisis bersama Perawat & Dokter',
    patientSpeech: '“Urin saya sering berbusa banyak di kamar mandi, apakah itu tanda bahaya?”',
    nurseSpeech: '“Urin berbusa menandakan proteinuria/albuminuria—mari telaah mekanismenya di glomerulus.”',
    question: '6. Proteinuria pada Penyakit Ginjal Kronis terjadi terutama karena:',
    options: [
      'Peningkatan sekresi glukosa oleh tubulus kontortus proksimal',
      'Kelebihan reabsorpsi natrium oleh tubulus distal',
      'Peningkatan produksi renin oleh sel jukstaglomerular',
      'Kenaikan tekanan osmotik plasma darah',
      'Kerusakan sawar filtrasi glomerulus sehingga protein plasma lolos ke dalam filtrat'
    ],
    answerIndex: 4,
    explanation:
      'Membran filtrasi glomerulus normal bermuatan negatif (polianion) yang menahan albumin. Kerusakan sawar filtrasi dan hiperfiltrasi membuat protein plasma lolos ke urin.',
    topicTag: 'Bab II · Filtrasi Glomerulus'
  },
  {
    id: 7,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Edukasi Fase Penurunan Cadangan Ginjal',
    patientSpeech: '“Dulu saya tidak merasa sakit apa-apa, kok tiba-tiba ginjal saya sudah rusak parah?”',
    nurseSpeech: '“Di fase awal, nefron sehat masih bekerja kompensasi sehingga gejala belum terasa.”',
    question:
      '7. Pada fase penurunan cadangan ginjal (diminished renal reserve), persentase kehilangan fungsi nefron yang umumnya terjadi tanpa gejala klinis mencolok adalah:',
    options: ['10 sampai 20%', '20 sampai 40%', '40 sampai 75%', '75 sampai 90%', 'Lebih dari 90%'],
    answerIndex: 2,
    explanation:
      'Pada fase diminished renal reserve, terjadi kehilangan 40–75% fungsi nefron namun hipertrofi dan hiperfiltrasi nefron utuh masih mempertahankan homeostasis tanpa gejala khas.',
    topicTag: 'Bab III · 4 Fase Klinis'
  },
  {
    id: 8,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Wawancara Pola Eliminasi oleh Perawat',
    patientSpeech: '“Pada tahap awal sakit ginjal dulu, saya justru sering terbangun malam untuk buang air kecil.”',
    nurseSpeech: '“Tepat, itu terjadi saat lengkung Henle dan tubulus kehilangan kemampuan memekatkan urin.”',
    question:
      '8. Gejala khas pada fase insufisiensi renal (kerusakan 75 sampai 90% massa nefron) adalah:',
    options: [
      'Hiperkalemia berat disertai aritmia ventrikel mendadak',
      'Edema paru akut masif',
      'Kejang umum berulang',
      'Poliuria dan nokturia akibat hilangnya kemampuan ginjal memekatkan urin',
      'Ikterus berat akibat kegagalan hati'
    ],
    answerIndex: 3,
    explanation:
      'Pada fase insufisiensi renal (75–90% nefron rusak), kreatinin dan BUN mulai naik, serta ginjal gagal memekatkan urin sehingga muncul poliuria dan nokturia.',
    topicTag: 'Bab III · Fase Insufisiensi Renal'
  },
  {
    id: 9,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Konferensi Kasus Patofisiologi Nefron',
    patientSpeech: '“Bagaimana sisa ginjal yang sehat berusaha menggantikan bagian yang rusak?”',
    nurseSpeech: '“Perawat memahami hipotesis nefron utuh agar dapat menjelaskan mengapa kontrol tensi sangat vital.”',
    question:
      '9. Ketika sebagian nefron mengalami kerusakan permanen, mekanisme kompensasi pada hipotesis nefron utuh ditandai dengan:',
    options: [
      'Hipertrofi struktural dan hiperfiltrasi nefron yang masih sehat untuk mempertahankan LFG total',
      'Penurunan aliran darah ke ginjal secara permanen sejak awal',
      'Penghentian produksi urin secara tiba-tiba pada stadium 1',
      'Peningkatan kalsium serum tanpa batas fisiologis',
      'Penghentian total fungsi tubulus kolektivus'
    ],
    answerIndex: 0,
    explanation:
      'Menurut hipotesis nefron utuh, nefron yang tersisa mengalami hipertrofi dan hiperfiltrasi kompensatorik; namun jangka panjang hiperfiltrasi ini justru memicu aktivasi RAAS dan glomerulosklerosis.',
    topicTag: 'Bab IV · Hipotesis Nefron Utuh'
  },
  {
    id: 10,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Anamnesis Riwayat Etiologi PGK',
    patientSpeech: '“Saya punya riwayat batu ginjal menahun sejak 2001, apakah itu bisa memicu gagal ginjal?”',
    nurseSpeech: '“Ya, hambatan aliran keluar urin termasuk kelompok etiologi postrenal yang memicu hidronefrosis.”',
    question: '10. Kelompok etiologi PGK yang termasuk gangguan obstruktif (postrenal) adalah:',
    options: [
      'Glomerulonefritis akut pascainfeksi',
      'Batu ginjal (kalkuli) dan pembesaran prostat',
      'Lupus eritematosus sistemik (lupus nefritis)',
      'Penyakit ginjal polikistik herediter',
      'Diabetes melitus tidak terkontrol'
    ],
    answerIndex: 1,
    explanation:
      'Batu ginjal (kalkuli), pembesaran prostat, striktur uretra, dan fibrosis retroperitoneal menyebabkan obstruksi postrenal yang memicu tekanan balik, hidronefrosis, dan atrofi nefron.',
    topicTag: 'Bab IV · 8 Kelompok Etiologi'
  },
  {
    id: 11,
    category: 'TEORI',
    role: 'PHARMACIST',
    sceneTitle: 'Rekonsiliasi Obat Perawat & Apoteker',
    patientSpeech: '“Kalau pinggang saya pegal di rumah, bolehkah saya beli obat anti nyeri warung sendiri?”',
    nurseSpeech: '“Hati-hati! Mari kita cek daftar zat nefrotoksik bersama Apt. Rini sebelum minum obat apa pun.”',
    question:
      '11. Berikut ini termasuk zat nefrotoksik yang harus dihindari pada pasien PGK, KECUALI:',
    options: [
      'OAINS (NSAID) seperti ibuprofen atau diklofenak',
      'Antibiotik golongan aminoglikosida',
      'Media kontras intravena pada pemeriksaan radiologi',
      'Penyalahgunaan analgesik jangka panjang',
      'Parasetamol sesuai dosis terukur atas indikasi medis'
    ],
    answerIndex: 4,
    explanation:
      'OAINS, aminoglikosida, kontras IV, dan logam berat bersifat nefrotoksik. Parasetamol dapat digunakan sesuai dosis terukur untuk nyeri ringan–sedang pada pasien PGK.',
    topicTag: 'Bab IV & VI · Kewaspadaan Nefrotoksin'
  },
  {
    id: 12,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Promosi Kesehatan & Pencegahan PGK',
    patientSpeech: '“Anak saya khawatir keturunan penyakit ginjal—hal apa yang justru melindungi ginjal?”',
    nurseSpeech: '“Sebagai edukator, perawat meluruskan faktor risiko progresivitas PGK versus gaya hidup protektif.”',
    question:
      '12. Menurut modul, faktor berikut TIDAK termasuk faktor risiko yang mempercepat timbulnya atau progresivitas PGK:',
    options: [
      'Diabetes melitus dengan kontrol glikemik buruk',
      'Riwayat penyakit ginjal dalam keluarga',
      'Aktivitas fisik yang teratur',
      'Usia lanjut',
      'Kebiasaan merokok atau produk tembakau'
    ],
    answerIndex: 2,
    explanation:
      'Aktivitas fisik teratur merupakan salah satu dari 9 pilar pencegahan PGK, bukan faktor risiko yang mempercepat kerusakan ginjal.',
    topicTag: 'Bab IV · Faktor Risiko PGK'
  },
  {
    id: 13,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Pengkajian Rongga Mulut oleh Perawat',
    patientSpeech: '“Mulut saya terasa seperti logam dan keluarga bilang napas saya berbau pesing tajam.”',
    nurseSpeech: '“Itu disebut uremic fetor—mari kita pahami mekanismenya dan lakukan oral hygiene rutin.”',
    question:
      '13. Bau napas seperti amonia (uremic fetor) pada pasien gagal ginjal stadium terminal terjadi karena:',
    options: [
      'Ureum di saliva dan saluran cerna diuraikan menjadi amonia oleh bakteri',
      'Peningkatan produksi keton akibat puasa berkepanjangan',
      'Infeksi paru yang menghasilkan gas berbau tajam',
      'Perdarahan saluran cerna bagian bawah',
      'Konsumsi makanan berbumbu tajam sebelum sesi dialisis'
    ],
    answerIndex: 0,
    explanation:
      'Pada uremia berat, kadar ureum yang tinggi di saliva dan saluran cerna dipecah oleh bakteri menjadi amonia, menimbulkan uremic fetor dan rasa logam di mulut.',
    topicTag: 'Bab V · Manifestasi Gastrointestinal'
  },
  {
    id: 14,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Skrining Gejala Neurologis oleh Perawat',
    patientSpeech: '“Telapak kaki saya terasa panas terbakar dan malam hari kaki selalu gelisah ingin digerakkan.”',
    nurseSpeech: '“Keluhan ini sering dianggap biasa oleh pasien HD, padahal merupakan komplikasi neurologis uremik.”',
    question:
      '14. Pasien ESRD mengeluh rasa terbakar pada kedua telapak kaki dan kaki terasa gelisah (restless legs). Gejala ini paling berkaitan dengan:',
    options: [
      'Artritis reumatoid autoimun',
      'Anemia defisiensi besi ringan',
      'Hiperkalemia akut',
      'Neuropati perifer akibat penumpukan toksin uremik dan gangguan elektrolit',
      'Trombosis vena dalam bilateral'
    ],
    answerIndex: 3,
    explanation:
      'Penimbunan toksin nitrogen dan gangguan elektrolit pada ESRD menyebabkan neuropati perifer (rasa terbakar/kesemutan di kaki) dan sindrom kaki gelisah (restless legs).',
    topicTag: 'Bab V · Manifestasi Neurologis'
  },
  {
    id: 15,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Pengkajian Integumen oleh Perawat Paliatif',
    patientSpeech: '“Kulit seluruh tubuh saya kering sekali dan gatal hebat terutama saat malam hari.”',
    nurseSpeech: '“Pruritus uremik sangat menurunkan kualitas tidur—mari kita kenali penyebab dasarnya.”',
    question:
      '15. Gatal hebat (pruritus uremik) pada pasien gagal ginjal stadium terminal paling berkaitan dengan mekanisme:',
    options: [
      'Peningkatan kadar kalium pada lapisan epidermis',
      'Penumpukan kristal kalsium-fosfat, toksin uremik di jaringan subkutan, dan atrofi kelenjar keringat',
      'Kekurangan asupan vitamin C harian',
      'Dehidrasi berat akibat diuresis osmotik',
      'Infeksi jamur kulit menyeluruh'
    ],
    answerIndex: 1,
    explanation:
      'Pruritus uremik dipicu oleh atrofi kelenjar keringat/sebasea serta pengendapan kristal kalsium-fosfat dan toksin uremik pada jaringan subkutan.',
    topicTag: 'Bab V · Manifestasi Integumen'
  },
  {
    id: 16,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Auskultasi Jantung Perawat & Dokter',
    patientSpeech: '“Dada saya terasa nyeri tumpul saat menarik napas dalam dan leher tampak tegang.”',
    nurseSpeech: '“Saat auskultasi terdengar suara gesekan khas (pericardial friction rub)—segera lapor dr. Hendra!”',
    question: '16. Temuan pericardial friction rub pada pasien ESRD menunjukkan adanya:',
    options: [
      'Gagal ginjal akut yang segera pulih spontan',
      'Hipoksia ringan pada otot jantung',
      'Anemia normositik stabil',
      'Hiperkalemia derajat ringan',
      'Peradangan kantung perikardium (perikarditis uremik) akibat iritasi toksin uremik'
    ],
    answerIndex: 4,
    explanation:
      'Pericardial friction rub adalah tanda khas perikarditis uremik akibat retensi toksin uremik/dialisis tidak adekuat yang berisiko berkembang menjadi efusi perikardial dan tamponade jantung.',
    topicTag: 'Bab V · Komplikasi Kardiovaskular'
  },
  {
    id: 17,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Interpretasi USG Ginjal bersama Perawat',
    patientSpeech: '“Dok, Ns., hasil USG menyebutkan kedua ginjal saya mengecil, apa artinya?”',
    nurseSpeech: '“Gambaran contracted kidneys membantu membedakan PGK ireversibel dari gagal ginjal akut.”',
    question: '17. Gambaran ultrasonografi (USG) ginjal yang paling khas pada PGK stadium lanjut adalah:',
    options: [
      'Ukuran kedua ginjal membesar dengan korteks menebal',
      'Ukuran ginjal normal disertai batu tunggal di pelvis renalis',
      'Ukuran kedua ginjal mengecil (contracted kidneys) dengan korteks menipis dan parenkim hiperekoik',
      'Massa padat tunggal pada kutub superior ginjal kanan',
      'Cairan bebas masif di rongga pleura bilateral'
    ],
    answerIndex: 2,
    explanation:
      'Pada PGK kronis ireversibel, USG menunjukkan kedua ginjal mengecil (contracted kidneys), korteks menipis/hiperekoik, dan batas korteks-medula kabur.',
    topicTag: 'Bab V · Pemeriksaan Penunjang USG'
  },
  {
    id: 18,
    category: 'TEORI',
    role: 'DOCTOR',
    sceneTitle: 'Analisis Hasil Lab Fungsi Ginjal',
    patientSpeech: '“Antara ureum dan kreatinin, mana yang paling peka menunjukkan kerusakan nefron saya?”',
    nurseSpeech: '“Perawat memantau tren kreatinin serum dan klirens kreatinin 24 jam secara cermat.”',
    question:
      '18. Pemeriksaan laboratorium darah yang paling sensitif untuk menilai penurunan massa nefron ginjal adalah:',
    options: [
      'Kadar kreatinin serum',
      'Kadar glukosa darah puasa',
      'Kadar hemoglobin total',
      'Kadar kalium dalam urin sewaktu',
      'Jumlah leukosit darah tepi'
    ],
    answerIndex: 0,
    explanation:
      'Kreatinin diproduksi secara konstan dari metabolisme otot dan sedikit dipengaruhi diet dibanding ureum (BUN), sehingga menjadi indikator paling sensitif penurunan massa nefron.',
    topicTag: 'Bab V · Laboratorium Ginjal'
  },
  {
    id: 19,
    category: 'TEORI',
    role: 'DIETITIAN',
    sceneTitle: 'Review Nutrisi Perawat & Ahli Gizi',
    patientSpeech: '“Apakah pola makan protein memengaruhi angka ureum darah saya?”',
    nurseSpeech: '“Benar, bersama Ahli Gizi kita cek faktor yang memengaruhi rasio normal ureum terhadap kreatinin 20:1.”',
    question:
      '19. Rasio ureum terhadap kreatinin darah normalnya sekitar 20:1. Kadar ureum (BUN) dan rasio ini dapat meningkat pada kondisi berikut, KECUALI:',
    options: [
      'Perdarahan saluran cerna',
      'Demam atau katabolisme jaringan tinggi',
      'Obstruksi saluran kemih',
      'Diet rendah protein yang ketat',
      'Penggunaan obat kortikosteroid'
    ],
    answerIndex: 3,
    explanation:
      'Ureum berasal dari metabolisme protein; diet rendah protein yang ketat justru menurunkan pembentukan ureum sehingga rasio ureum:kreatinin tidak meningkat.',
    topicTag: 'Bab V & VI · Ureum & Protein'
  },
  {
    id: 20,
    category: 'TEORI',
    role: 'DIETITIAN',
    sceneTitle: 'Konseling Terapi Konservatif PGK',
    patientSpeech: '“Jika saya menjalani terapi konservatif dan diet ginjal, apa tujuan utamanya, Ns.?”',
    nurseSpeech: '“Perawat dan Ahli Gizi menyelaraskan terapi konservatif agar fungsi ginjal tersisa tetap terlindungi.”',
    question: '20. Tujuan utama terapi konservatif dan pengaturan nutrisi pada pasien PGK adalah:',
    options: [
      'Menghilangkan kebutuhan terapi pengganti ginjal pada semua pasien selamanya',
      'Memperlambat penurunan fungsi ginjal tersisa, meminimalkan akumulasi toksin azotemia, serta menjaga nutrisi dan keseimbangan cairan-elektrolit',
      'Mengembalikan nilai LFG menjadi di atas 100 mL/menit',
      'Menggantikan seluruh fungsi endokrin ginjal tanpa obat',
      'Menghentikan produksi urin secara bertahap'
    ],
    answerIndex: 1,
    explanation:
      'Terapi konservatif bertujuan memperlambat laju penurunan fungsi ginjal yang tersisa, menekan akumulasi toksin uremik, mempertahankan status gizi optimal, dan menjaga homeostasis cairan-elektrolit.',
    topicTag: 'Bab VI · Terapi Konservatif'
  },
  {
    id: 21,
    category: 'TEORI',
    role: 'PHARMACIST',
    sceneTitle: 'Edukasi Terapi Epogen (rHuEPO)',
    patientSpeech: '“Saya disuntik Epogen 3 kali seminggu, sampai angka hematokrit berapa targetnya?”',
    nurseSpeech: '“Mari kita pastikan target terapi eritropoietin bersama Apt. Rini agar aman dan tidak memicu hipertensi.”',
    question:
      '21. Target hematokrit yang umumnya ingin dicapai dengan terapi recombinant human erythropoietin (rHuEPO / Epogen) pada pasien PGK adalah:',
    options: ['15 sampai 20%', '20 sampai 25%', '25 sampai 30%', '28 sampai 32%', '33 sampai 38%'],
    answerIndex: 4,
    explanation:
      'rHuEPO (Epogen) diberikan IV/SC tiga kali seminggu dengan target hematokrit 33–38% yang membutuhkan waktu 2–6 minggu untuk meningkat.',
    topicTag: 'Bab VI · Tatalaksana Anemia'
  },
  {
    id: 22,
    category: 'TEORI',
    role: 'HD_NURSE',
    sceneTitle: 'Monitoring Efek Samping di Unit HD',
    patientSpeech: '“Setelah rutin suntik Epogen, apa yang perlu selalu diperiksa perawat saat saya cuci darah?”',
    nurseSpeech: '“Perawat HD memantau ketat tekanan darah, cadangan besi, dan penyesuaian dosis heparin.”',
    question:
      '22. Efek samping terapi eritropoietin (Epogen) yang wajib diwaspadai dan dipantau oleh perawat pada pasien hemodialisis adalah:',
    options: [
      'Hipertensi dan peningkatan pembekuan pada akses vaskular',
      'Hipoglikemia berat pascadialisis',
      'Penurunan tekanan darah drastis setiap suntikan',
      'Diare sekretorik kronis',
      'Hipokalsemia akut disertai tetani'
    ],
    answerIndex: 0,
    explanation:
      'Epogen dapat menimbulkan hipertensi (terutama tahap awal) dan meningkatkan risiko pembekuan di akses vaskular, sehingga perawat perlu memantau TD dan mengatur heparinisasi dialisis.',
    topicTag: 'Bab VI · Pemantauan Epogen'
  },
  {
    id: 23,
    category: 'TEORI',
    role: 'NURSE',
    sceneTitle: 'Paradigma Perawatan Paliatif Nefrologi',
    patientSpeech: '“Apakah perawatan paliatif berarti saya sudah tidak boleh cuci darah lagi, Ns.?”',
    nurseSpeech: '“Tidak, Pak! Perawatan paliatif modern berjalan beriringan sejak dini untuk menjaga kualitas hidup.”',
    question:
      '23. Menurut paradigma modern dalam modul, pendekatan perawatan paliatif pada pasien gagal ginjal stadium terminal sebaiknya:',
    options: [
      'Hanya diberikan pada pasien yang sudah berada di fase menjelang ajal',
      'Menggantikan seluruh terapi kuratif dan prosedur terapi pengganti ginjal',
      'Diintegrasikan sejak dini bersamaan dengan terapi kuratif maupun terapi pengganti ginjal untuk mengoptimalkan kualitas hidup',
      'Diberikan hanya setelah transplantasi ginjal mengalami penolakan',
      'Berfokus semata-mata pada pencapaian angka laboratorium ureum dan kreatinin'
    ],
    answerIndex: 2,
    explanation:
      'Renal supportive/palliative care diintegrasikan sejak dini bersamaan dengan terapi kuratif atau RRT agar gejala fisik, psikologis, sosial, dan spiritual terkendali optimal.',
    topicTag: 'Bab I · Paradigma Paliatif'
  },
  {
    id: 24,
    category: 'TEORI',
    role: 'DIETITIAN',
    sceneTitle: 'Evaluasi Kepatuhan Pasien Hemodialisis',
    patientSpeech: '“Jujur, Ns., paling berat buat saya itu menahan nafsu makan dan pantangan diet di rumah.”',
    nurseSpeech: '“Keluhan Bapak sesuai bukti riset Naalweh dkk.—kepatuhan diet memang tantangan terbesar pasien HD.”',
    question:
      '24. Berdasarkan penelitian Naalweh dkk. (2017) pada pasien hemodialisis yang dikutip di modul, tingkat kepatuhan terendah tercatat pada aspek:',
    options: [
      'Kepatuhan minum obat (81%)',
      'Kehadiran pada sesi hemodialisis (52%)',
      'Pembatasan asupan cairan (31%)',
      'Pembatasan diet (24%)',
      'Pemeriksaan laboratorium bulanan'
    ],
    answerIndex: 3,
    explanation:
      'Data studi Naalweh et al. (2017) menunjukkan kepatuhan diet paling rendah (24%), diikuti pembatasan cairan (31%), kehadiran HD (52%), dan kepatuhan obat (81%).',
    topicTag: 'Bab VII · Bukti Kepatuhan HD'
  },
  {
    id: 25,
    category: 'TEORI',
    role: 'CHAPLAIN',
    sceneTitle: 'Pengkajian Spiritual Perawat & Rohaniawan',
    patientSpeech: '“Saya ikhlas menerima ujian ini, rutin sholat dan berdoa, dan ingin lebih tenang lagi batinnya.”',
    nurseSpeech: '“Sikap adaptif ini sesuai diagnosis promosi kesehatan SDKI D.0082—mari kita fasilitasi bersama Ust. Salman.”',
    question:
      '25. Diagnosis keperawatan Kesiapan Peningkatan Kesejahteraan Spiritual (SDKI D.0082) pada pasien ESRD paling tepat dirumuskan ketika:',
    options: [
      'Pasien menolak seluruh terapi medis karena marah dan menyangkal penyakitnya',
      'Pasien sudah memiliki kepasrahan, kesabaran, dan pola hubungan spiritual yang baik serta ingin ditingkatkan lebih lanjut',
      'Pasien tidak mampu berdoa sama sekali karena delirium berat',
      'Pasien mengalami krisis spiritual berat yang memerlukan rujukan psikiatri segera',
      'Pasien mengalami disorientasi waktu dan tempat akibat ensefalopati'
    ],
    answerIndex: 1,
    explanation:
      'SDKI D.0082 adalah diagnosis promosi kesehatan yang digunakan ketika pasien menunjukkan pola spiritual adaptif (pasrah, bersyukur, rajin ibadah) dan siap diperkuat melalui Dukungan Spiritual (SIKI I.09276).',
    topicTag: 'Bab VII · SDKI D.0082'
  },

  // =========================================================================
  // BAGIAN B: 25 SOAL KASUS KLINIS INTERPROFESIONAL BERFOKUS PERAWAT (26–50)
  // =========================================================================
  {
    id: 26,
    category: 'KASUS',
    role: 'HD_NURSE',
    sceneTitle: 'Kasus Hipervolemia di Unit Hemodialisis',
    patientSpeech: '“Ns. Bima, berat badan saya naik 3,5 kg dalam 3 hari, kaki bengkak, dan tidur harus pakai 2 bantal.”',
    nurseSpeech: '“Ada tanda ortopnea dan kelebihan cairan intradialitik—apa prioritas manajemen hipervolemia perawat?”',
    question:
      '26. Tn. R (55 tahun) menjalani hemodialisis dua kali seminggu. Berat badannya naik 3,5 kg sejak sesi terakhir, mengeluh sesak saat berbaring (ortopnea), dan kedua tungkai edema. Tindakan keperawatan prioritas yang paling tepat adalah:',
    options: [
      'Membatasi asupan cairan dan natrium, menimbang berat badan setiap hari, dan melaporkan kenaikan berat badan ke tim dialisis untuk kolaborasi ultrafiltrasi',
      'Memberikan minum air putih sebanyak-banyaknya untuk merangsang diuresis',
      'Menganjurkan tirah baring total tanpa pembatasan cairan harian',
      'Memberikan diet tinggi garam agar tekanan darah tetap stabil',
      'Menunda penimbangan berat badan hingga jadwal kontrol bulan depan'
    ],
    answerIndex: 0,
    explanation:
      'Kenaikan BB intradialitik 3,5 kg disertai ortopnea dan edema tungkai menunjukkan Hipervolemia (SDKI D.0022). Prioritas SIKI I.03114: batasi cairan & natrium, pantau BB harian, dan kolaborasi ultrafiltrasi.',
    topicTag: 'Bab VII · Hipervolemia (D.0022)'
  },
  {
    id: 27,
    category: 'KASUS',
    role: 'PHARMACIST',
    sceneTitle: 'Kolaborasi Manajemen Nyeri Paliatif',
    patientSpeech: '“Nyeri pinggang dan tulang saya skala 7 dari 10, saya tidak bisa tidur semalaman.”',
    nurseSpeech: '“Ns. Ayu berkoordinasi dengan Apoteker dan Dokter memilih analgetik yang aman bagi ginjal stadium 5.”',
    question:
      '27. Tn. B (62 tahun, gagal ginjal stadium terminal) mengeluh nyeri pinggang dan nyeri tulang berat (skala 7). Pilihan analgesik yang paling aman dan sesuai untuk fungsi ginjalnya adalah:',
    options: [
      'Ibuprofen 400 mg tiap 6 jam',
      'Natrium diklofenak 50 mg tiap 8 jam',
      'Kodein 30 mg tiap 4 jam',
      'Morfin dosis rutin tanpa penyesuaian renal',
      'Fentanil atau hidromorfon dosis terukur sesuai kolaborasi medis'
    ],
    answerIndex: 4,
    explanation:
      'Pada ESRD, OAINS (ibuprofen/diklofenak) dihindari karena nefrotoksik & memicu perdarahan GI; morfin & kodein dihindari karena akumulasi metabolit neurotoksik. Fentanil atau hidromorfon dosis terukur lebih aman.',
    topicTag: 'Bab VI · Manajemen Nyeri Paliatif'
  },
  {
    id: 28,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Asuhan Pruritus Uremik oleh Perawat',
    patientSpeech: '“Gatal di kulit saya tak tertahankan sampai lengan saya penuh bekas garukan lecet, Ns.”',
    nurseSpeech: '“Mari kita terapkan intervensi keperawatan nonfarmakologis agar kulit terlindung dari infeksi.”',
    question:
      '28. Ny. C (48 tahun, pasien hemodialisis) mengeluh gatal hebat dan kulit kering bersisik hingga muncul luka kecil akibat garukan. Tindakan keperawatan nonfarmakologis yang paling tepat adalah:',
    options: [
      'Membiarkan kuku tetap panjang agar rasa gatal puas digaruk',
      'Memotong kuku pendek, menjaga kebersihan kuku, mandi air suam-suam kuku, dan mengoleskan emolien bebas pewangi',
      'Mandi dengan air panas agar pori-pori terbuka dan lebih bersih',
      'Menggunakan sabun antiseptik keras berpewangi setiap hari',
      'Memakai pakaian ketat berbahan sintetis agar kulit tidak digaruk'
    ],
    answerIndex: 1,
    explanation:
      'Intervensi keperawatan pruritus uremik: oleskan pelembap/emolien bebas pewangi rutin, mandi air suam-suam kuku (bukan air panas), sabun pH seimbang, dan potong kuku pendek untuk mencegah luka garukan.',
    topicTag: 'Bab VI · Pruritus Uremik'
  },
  {
    id: 29,
    category: 'KASUS',
    role: 'DIETITIAN',
    sceneTitle: 'Konseling Diet Kalium Perawat & Ahli Gizi',
    patientSpeech: '“Kalium saya 6,1 mEq/L ya? Padahal setiap pagi saya minum jus jeruk dan makan pisang biar sehat.”',
    nurseSpeech: '“Pisang dan jeruk sangat tinggi kalium, Bu—Ahli Gizi dan Perawat bantu susun alternatif sumber energi aman.”',
    question:
      '29. Ny. P (44 tahun, pasien hemodialisis) memiliki kadar kalium serum 6,1 mEq/L dan mengaku setiap hari mengonsumsi pisang serta jus jeruk. Edukasi diet yang paling tepat adalah:',
    options: [
      'Memperbanyak pisang dan jeruk untuk menjaga cadangan energi tubuh',
      'Minum susu 1 liter setiap hari untuk memperkuat massa tulang',
      'Membatasi pisang, jeruk, kentang, dan kacang-kacangan, serta memenuhi kecukupan energi dari karbohidrat dan lemak',
      'Mengonsumsi dua butir kuning telur setiap pagi secara rutin',
      'Menambahkan garam dapur pada setiap porsi makanan agar nafsu makan naik'
    ],
    answerIndex: 2,
    explanation:
      'Makanan tinggi kalium (pisang, jeruk, kentang, kacang-kacangan) harus dibatasi untuk mencegah aritmia fatal. Energi dipenuhi secara adekuat dari karbohidrat dan lemak untuk mencegah katabolisme otot.',
    topicTag: 'Bab VI · Pembatasan Kalium'
  },
  {
    id: 30,
    category: 'KASUS',
    role: 'DOCTOR',
    sceneTitle: 'Kegawatan Hiperkalemia Perawat & Dokter',
    patientSpeech: '“Tiba-tiba otot saya lemas sekali, perut kram, dan dada berdebar kencang!”',
    nurseSpeech: '“Kalium serum 6,8 mEq/L! Ini ancaman aritmia ventrikel—apa tindakan darurat perawat?”',
    question:
      '30. Tn. G (58 tahun, ESRD) mengeluh kelemahan otot berat, kram perut, dan jantung berdebar dengan hasil kalium serum 6,8 mEq/L. Tindakan keperawatan prioritas yang paling tepat adalah:',
    options: [
      'Menunggu hingga jadwal hemodialisis rutin dua hari lagi',
      'Memberikan minum banyak air agar kalium keluar lewat urin',
      'Memberikan jus buah tinggi kalium untuk menyeimbangkan elektrolit',
      'Segera melaporkan ke dokter dan menyiapkan pemeriksaan EKG 12 sadapan untuk memantau gelombang T runcing dan risiko aritmia',
      'Memijat seluruh ekstremitas agar kelemahan otot berkurang'
    ],
    answerIndex: 3,
    explanation:
      'Kalium > 5,5 mEq/L (apalagi 6,8 mEq/L dengan palpitasi & kelemahan otot) berisiko tinggi aritmia ventrikel dan henti jantung. Perawat wajib segera lapor dokter dan menyiapkan pemantauan EKG.',
    topicTag: 'Bab V · Kegawatan Hiperkalemia'
  },
  {
    id: 31,
    category: 'KASUS',
    role: 'HD_NURSE',
    sceneTitle: 'Pengkajian Akses Vaskular AV Shunt',
    patientSpeech: '“Ns., biasanya kalau saya pegang lengan kiri ada getaran halus, kok sejak tadi pagi hilang ya?”',
    nurseSpeech: '“Saya cek palpasi thrill dan auskultasi bruit—tidak teraba! Ini tanda bahaya akses vaskular.”',
    question:
      '31. Ny. T (40 tahun, pasien hemodialisis dengan AV shunt di lengan kiri) tidak lagi teraba getaran (thrill) pada fistulanya saat pengkajian. Tindakan keperawatan yang paling tepat adalah:',
    options: [
      'Segera melaporkan ke unit dialisis atau dokter karena hilangnya getaran menandakan kemungkinan sumbatan (trombosis) akses vaskular',
      'Memijat area fistula secara kuat agar aliran darah kembali lancar',
      'Menunggu hingga jadwal dialisis minggu depan untuk memeriksa ulang',
      'Mengikat lengan akses dengan perban elastis ketat',
      'Mengukur tekanan darah pada lengan kiri untuk memastikan perfusi'
    ],
    answerIndex: 0,
    explanation:
      'Hilangnya getaran (thrill) atau desiran (bruit) merupakan tanda bahaya trombosis/oklusi AV shunt yang harus segera dilaporkan ke tim medis/unit dialisis—jangan dipijat atau ditekan.',
    topicTag: 'Bab VII · Perawatan AV Shunt'
  },
  {
    id: 32,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Perawatan Konservatif Komprehensif Lansia',
    patientSpeech: '“Di usia 78 tahun dengan sakit jantung berat, saya dan keluarga memilih tidak cuci darah, tapi ingin nyaman.”',
    nurseSpeech: '“Perawat menghormati keputusan Bapak melalui Perawatan Konservatif Komprehensif yang aktif.”',
    question:
      '32. Tn. K (78 tahun, PGK stadium 5 dengan gagal jantung dan frailty berat) memilih perawatan konservatif non-dialisis setelah berdiskusi bersama dokter dan keluarga. Peran perawat paliatif yang paling tepat adalah:',
    options: [
      'Memaksa pasien tetap dibawa ke unit dialisis karena dialisis wajib bagi semua pasien',
      'Menghentikan seluruh pemantauan klinis karena pasien menolak hemodialisis',
      'Menyerahkan seluruh perawatan di rumah tanpa edukasi maupun pendampingan',
      'Menganjurkan diet sangat tinggi protein agar kondisi fisik pulih total',
      'Mengendalikan gejala uremik secara optimal, mengatur diet-cairan realistis, serta memberi dukungan psikospiritual intensif bagi pasien dan keluarga'
    ],
    answerIndex: 4,
    explanation:
      'Comprehensive Conservative Care adalah tata laksana aktif non-dialisis yang berfokus pada pengendalian gejala uremik optimal, kenyamanan, koreksi anemia/asidosis realistis, dan dukungan psikospiritual.',
    topicTag: 'Bab VI · Konservatif Komprehensif'
  },
  {
    id: 33,
    category: 'KASUS',
    role: 'DOCTOR',
    sceneTitle: 'Penanganan Anemia Berat Simtomatik',
    patientSpeech: '“Hb saya 6,5 g/dL dan saya sesak walau hanya berbicara—apakah suntikan Epogen langsung menyembuhkan hari ini?”',
    nurseSpeech: '“Perawat menjelaskan perbedaan onset Epogen dengan kebutuhan transfusi PRC pada anemia berat simtomatik.”',
    question:
      '33. Tn. J (52 tahun, ESRD) datang dengan Hb 6,5 g/dL, lemas berat, dan sesak saat berbicara. Terkait rencana terapi epoetin (Epogen), pernyataan perawat yang paling tepat adalah:',
    options: [
      'Epoetin akan menaikkan Hb dalam beberapa jam hari ini sehingga tidak perlu tindakan lain',
      'Epoetin membutuhkan 2 sampai 6 minggu untuk menaikkan hematokrit, sehingga koreksi segera pada anemia berat simtomatik memerlukan transfusi PRC secara hati-hati',
      'Pasien cukup diberi vitamin C dosis tinggi tanpa transfusi maupun epoetin',
      'Pasien cukup diberi diet tinggi protein untuk menaikkan Hb secara instan',
      'Transfusi PRC dilarang mutlak pada pasien ESRD dalam kondisi apa pun'
    ],
    answerIndex: 1,
    explanation:
      'Epogen tidak ditujukan untuk koreksi segera karena hematokrit baru meningkat dalam 2–6 minggu. Anemia simtomatik berat memerlukan transfusi PRC secara hati-hati untuk mencegah overload sirkulasi.',
    topicTag: 'Bab VI · Epogen vs Transfusi PRC'
  },
  {
    id: 34,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Pengkajian Konsep Diri (Pola Gordon 7)',
    patientSpeech: '“Saya merasa hanya jadi beban istri dan anak-anak, tidak berguna lagi sebagai kepala keluarga...”',
    nurseSpeech: '“Perawat mendengarkan secara empatik dan merumuskan diagnosis psikososial yang paling tepat.”',
    question:
      '34. Tn. R (60 tahun, PGK stadium 5) berkata dengan murung: "Saya merasa menjadi beban bagi istri dan anak-anak, saya tidak lagi berguna sebagai kepala keluarga." Diagnosis keperawatan yang paling sesuai adalah:',
    options: [
      'Kesiapan peningkatan kesejahteraan spiritual',
      'Hipervolemia',
      'Harga diri rendah situasional',
      'Defisit nutrisi',
      'Nyeri kronis'
    ],
    answerIndex: 2,
    explanation:
      'Ungkapan merasa tidak berguna dan menjadi beban keluarga akibat perubahan peran sosial dan ketergantungan dialisis mencerminkan Harga Diri Rendah Situasional.',
    topicTag: 'Bab VII · Diagnosis Psikososial'
  },
  {
    id: 35,
    category: 'KASUS',
    role: 'DIETITIAN',
    sceneTitle: 'Perhitungan Takaran Cairan Harian (Teach-Back)',
    patientSpeech: '“Kemarin jumlah air kencing saya seharian hanya 200 mL—hari ini maksimal boleh minum berapa banyak?”',
    nurseSpeech: '“Ayo kita hitung bersama rumus cairan harian agar Bapak dan Ibu mudah mempraktikkannya di rumah!”',
    question:
      '35. Tn. D (pasien gagal ginjal stadium terminal) mencatat produksi urin dalam 24 jam sebelumnya sebanyak 200 mL. Perkiraan total asupan cairan harian yang dianjurkan adalah:',
    options: ['2000 mL', '1200 mL', '500 mL', '700 sampai 800 mL', '2500 mL'],
    answerIndex: 3,
    explanation:
      'Rumus pembatasan cairan harian pada oliguria/ESRD adalah haluaran urin 24 jam sebelumnya + 500–600 mL (insensible water loss). Jadi 200 mL + 500–600 mL = 700 sampai 800 mL/hari.',
    topicTag: 'Bab VI · Rumus Cairan Harian'
  },
  {
    id: 36,
    category: 'KASUS',
    role: 'PHARMACIST',
    sceneTitle: 'Edukasi Pengikat Fosfat (Kalsium Karbonat)',
    patientSpeech: '“Obat kalsium karbonat untuk menurunkan fosfat ini diminum sebelum makan atau saat makan, Bu?”',
    nurseSpeech: '“Perawat dan Apoteker memastikan teknik minum phosphate binder tepat agar fosfat terikat di usus.”',
    question:
      '36. Tn. P (50 tahun, PGK stadium 5 dengan fosfat 6,4 mg/dL) mendapat resep kalsium karbonat. Edukasi cara minum obat yang paling tepat adalah:',
    options: [
      'Diminum bersama makanan agar efektif mengikat fosfat dari makanan di saluran cerna',
      'Diminum saat perut kosong, dua jam sebelum makan',
      'Diganti dengan antasida yang mengandung magnesium agar lebih kuat',
      'Diminum hanya ketika kulit terasa gatal hebat',
      'Dihentikan segera karena kalsium berbahaya bagi semua pasien ginjal'
    ],
    answerIndex: 0,
    explanation:
      'Pengikat fosfat (kalsium karbonat) harus diminum bersama makanan untuk menghambat absorpsi fosfat makanan di saluran cerna; antasida berbasis magnesium harus dihindari karena risiko toksisitas magnesium.',
    topicTag: 'Bab VI · Pengikat Fosfat'
  },
  {
    id: 37,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Penanganan Kejang Ensefalopati Uremik',
    patientSpeech: '(Pasien dengan ensefalopati uremik tiba-tiba mengalami kejang tonik-klonik di ruang perawatan!)',
    nurseSpeech: '“Tetap tenang! Amankan jalan napas dan keselamatan fisik pasien sambil observasi onset serta durasi kejang.”',
    question:
      '37. Tn. Q (ESRD dengan ensefalopati uremik) tiba-tiba mengalami kejang di tempat tidur ruang rawat. Tindakan keperawatan prioritas yang paling tepat adalah:',
    options: [
      'Menahan seluruh ekstremitas pasien secara paksa agar berhenti bergerak',
      'Memasukkan sendok logam ke dalam mulut pasien agar lidah tidak tergigit',
      'Melindungi kepala dari cedera, memasang bantalan pada pagar tempat tidur, dan mencatat waktu mulai, tipe, serta durasi kejang sambil berkolaborasi terapi antikejang',
      'Segera memberi minum air putih agar pasien tidak dehidrasi',
      'Meninggalkan pasien sendiri untuk memanggil keluarganya terlebih dahulu'
    ],
    answerIndex: 2,
    explanation:
      'Prioritas keperawatan saat kejang uremik: jaga keselamatan pasien (lindungi kepala, beri bantalan pagar tempat tidur), jangan masukkan benda ke mulut/menahan paksa, catat onset-jenis-durasi kejang, dan kolaborasi diazepam/fenitoin IV.',
    topicTag: 'Bab VI · Kejang Ensefalopati'
  },
  {
    id: 38,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Manajemen Dispnea & Ortopnea di Ruang Rawat',
    patientSpeech: '“Ns., setiap kali berbaring datar napas saya sesak sekali dan sering terbangun malam hari.”',
    nurseSpeech: '“Kita atur posisi terapeutik segera untuk mengurangi beban paru dan mempermudah difusi oksigen.”',
    question:
      '38. Ny. F (46 tahun, PGK stadium 5 dengan kelebihan cairan) mengeluh sesak napas terutama saat berbaring dan sering terbangun malam hari (ortopnea). Posisi keperawatan yang paling tepat adalah:',
    options: [
      'Telentang datar (supinasi) tanpa bantal',
      'Tengkurap penuh (pronasi)',
      'Posisi Trendelenburg (kepala lebih rendah dari kaki)',
      'Miring kiri datar tanpa penopang kepala',
      'Posisi semi-Fowler atau high-Fowler disertai pembatasan cairan dan natrium'
    ],
    answerIndex: 4,
    explanation:
      'Posisi semi-Fowler atau high-Fowler menurunkan aliran balik vena ke jantung-paru dan memaksimalkan ekspansi diafragma pada dispnea/ortopnea, disertai pembatasan cairan-natrium dan latihan napas terarah.',
    topicTag: 'Bab VI · Manajemen Dispnea'
  },
  {
    id: 39,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Intervensi Manajemen Energi (SIKI I.05178)',
    patientSpeech: '“Badan saya cepat lemas setiap hari, pekerjaan rumah tidak ada yang selesai kalau dipaksa sekaligus.”',
    nurseSpeech: '“Kita terapkan strategi konservasi energi agar Ibu tetap bisa beraktivitas bermakna tanpa kelelahan berat.”',
    question:
      '39. Ny. G (50 tahun, pasien hemodialisis dengan anemia) mengeluh kelelahan kronis (fatigue) dan kesulitan menyelesaikan aktivitas harian. Intervensi manajemen energi yang paling tepat adalah:',
    options: [
      'Menyelesaikan semua pekerjaan rumah tangga sekaligus di pagi hari',
      'Menjadwalkan aktivitas prioritas pada saat energi optimal serta menyisipkan periode istirahat secara bertahap dan melibatkan keluarga',
      'Melarang pasien melakukan seluruh aktivitas fisik di rumah',
      'Menganjurkan konsumsi kopi dosis tinggi sepanjang hari agar tidak lelah',
      'Meminta pasien berolahraga intensitas berat setiap hari'
    ],
    answerIndex: 1,
    explanation:
      'Manajemen Energi (SIKI I.05178) pada Intoleransi Aktivitas (SDKI D.0056) berfokus pada konservasi energi: jadwalkan aktivitas prioritas saat energi optimal, aktivitas bertahap, sleep hygiene, dan libatkan keluarga.',
    topicTag: 'Bab VII · Intoleransi Aktivitas'
  },
  {
    id: 40,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Pendampingan Keluarga sebagai Unit Asuhan',
    patientSpeech: '“Saya istri Tn. H, jujur saya mulai kewalahan mengatur jadwal cuci darah, diet, dan minum obat di rumah.”',
    nurseSpeech: '“Dalam paliatif, keluarga adalah bagian dari unit asuhan—perawat siap melatih dan mendukung Ibu.”',
    question:
      '40. Istri Tn. H (47 tahun) mengatakan berkomitmen mendampingi suaminya namun merasa kewalahan dan ingin belajar cara mengatur jadwal dialisis, takaran cairan, serta diet di rumah. Diagnosis keperawatan keluarga yang paling sesuai adalah:',
    options: [
      'Hipervolemia',
      'Nyeri kronis',
      'Defisit nutrisi',
      'Kesiapan peningkatan koping keluarga (SDKI D.0090)',
      'Intoleransi aktivitas'
    ],
    answerIndex: 3,
    explanation:
      'Keluarga yang menunjukkan keterlibatan aktif namun membutuhkan penguatan kemampuan merawat pasien di rumah tepat diberi diagnosis Kesiapan Peningkatan Koping Keluarga (SDKI D.0090) dengan SIKI Dukungan Koping Keluarga.',
    topicTag: 'Bab VII · Koping Keluarga (D.0090)'
  },
  {
    id: 41,
    category: 'KASUS',
    role: 'HD_NURSE',
    sceneTitle: 'Edukasi Pemantauan Mandiri di Rumah',
    patientSpeech: '“Bagaimana cara saya tahu di rumah kalau cairan tubuh saya mulai menumpuk sebelum sesak?”',
    nurseSpeech: '“Kuncinya sederhana: timbang berat badan tiap pagi di waktu yang sama dan catat minum di gelas ukur!”',
    question:
      '41. Tn. N (55 tahun, pasien hemodialisis) sering minum melebihi takaran dan belum pernah memantau berat badan di rumah. Edukasi perawatan mandiri yang paling tepat diberikan perawat adalah:',
    options: [
      'Menimbang berat badan setiap hari pada waktu yang sama dan mencatat asupan cairan harian menggunakan gelas ukur',
      'Menimbang berat badan hanya satu bulan sekali saat kontrol poli',
      'Minum air sebanyak-banyaknya setiap kali mulut terasa kering',
      'Tidak perlu mencatat cairan selama jadwal hemodialisis teratur',
      'Menambah asupan garam agar cairan tersimpan merata'
    ],
    answerIndex: 0,
    explanation:
      'Menimbang berat badan setiap hari pada waktu yang sama (pagi hari) dan mencatat intake-output cairan membantu mendeteksi retensi cairan intradialitik secara dini.',
    topicTag: 'Bab VII & VIII · Edukasi Teach-Back'
  },
  {
    id: 42,
    category: 'KASUS',
    role: 'HD_NURSE',
    sceneTitle: 'Keamanan Prosedur pada Lengan AV Shunt',
    patientSpeech: '“Lengan kiri saya terpasang fistula AV shunt untuk cuci darah, mau tensi di sebelah mana, Ns.?”',
    nurseSpeech: '“Lengan akses harus dilindungi penuh—kita ukur tekanan darah di lengan kanan yang bebas akses!”',
    question:
      '42. Ny. O (58 tahun, pasien hemodialisis dengan AV shunt di lengan kiri) datang untuk kontrol rutin. Perawat hendak memeriksa tekanan darah pasien. Tindakan yang paling tepat adalah:',
    options: [
      'Mengukur tekanan darah pada lengan kiri karena arteri lebih mudah diraba',
      'Mengukur tekanan darah pada lengan kiri sambil memompa manset perlahan',
      'Mengukur tekanan darah pada lengan kanan dan menghindari seluruh penekanan maupun venipunktur pada lengan kiri',
      'Memasang manset tepat di atas lokasi fistula AV shunt',
      'Mengambil sampel darah vena rutin melalui lengan kiri'
    ],
    answerIndex: 2,
    explanation:
      'Pengukuran tekanan darah, pemasangan infus, pengambilan darah vena, dan penekanan ketat dilarang keras pada lengan yang terpasang akses vaskular AV shunt karena berisiko merusak atau menyumbat fistula.',
    topicTag: 'Bab VII · Proteksi AV Shunt'
  },
  {
    id: 43,
    category: 'KASUS',
    role: 'CHAPLAIN',
    sceneTitle: 'Kolaborasi Perawat & Rohaniawan/Ustadz',
    patientSpeech: '“Ns., sebelum cuci darah hati saya agak gelisah—bolehkah saya didampingi Ustadz untuk berdoa?”',
    nurseSpeech: '“Tentu, Pak! Perawat segera berkolaborasi dengan Ust. Salman dan memfasilitasi kenyamanan ibadah Bapak.”',
    question:
      '43. Tn. Z (65 tahun, beragama Islam) menjalani hemodialisis rutin dan menyampaikan keinginan mendapatkan bimbingan ustadz agar lebih tenang. Sikap dan tindakan perawat paliatif yang paling tepat adalah:',
    options: [
      'Menolak permintaan tersebut karena bimbingan rohani di luar urusan rumah sakit',
      'Meminta pasien menunda seluruh kegiatan ibadah sampai terapi dialisis selesai bertahun-tahun',
      'Mengambil alih penuh peran rohaniawan dan menolak melibatkan ustadz',
      'Mengabaikan permintaan karena fokus perawat hanya pada mesin dialisis',
      'Berkolaborasi dengan rohaniawan atau ustadz sesuai keyakinan pasien serta memfasilitasi pelaksanaan ibadah dan doa'
    ],
    answerIndex: 4,
    explanation:
      'Sesuai SIKI Dukungan Spiritual (I.09276) dan pilar kolaborasi interprofesional, perawat memfasilitasi ibadah serta berkolaborasi dengan rohaniawan/ustadz/pendeta sesuai keyakinan pasien.',
    topicTag: 'Bab I & VII · Dukungan Spiritual'
  },
  {
    id: 44,
    category: 'KASUS',
    role: 'DOCTOR',
    sceneTitle: 'Edukasi Pilihan Transplantasi Ginjal',
    patientSpeech: '“Keluarga kami bertanya tentang cangkok ginjal—apakah jauh lebih mahal dibanding cuci darah seumur hidup?”',
    nurseSpeech: '“Dokter dan Perawat menjelaskan fakta klinis tentang waktu terbaik dan efisiensi biaya transplantasi.”',
    question:
      '44. Keluarga Ny. X menanyakan informasi mengenai transplantasi ginjal sebagai pilihan Terapi Pengganti Ginjal (RRT). Informasi klinis yang paling akurat sesuai modul adalah:',
    options: [
      'Transplantasi ginjal selalu jauh lebih mahal daripada biaya pemeliharaan dialisis jangka panjang',
      'Keberhasilan lebih tinggi bila transplantasi dari donor hidup dilakukan sebelum dialisis dimulai, dengan biaya pemeliharaan jangka panjang sekitar sepertiga biaya dialisis',
      'Transplantasi hanya boleh dilakukan pada pasien berusia di bawah 20 tahun',
      'Transplantasi tidak memberikan perbaikan kualitas hidup dibanding dialisis kronis',
      'Ginjal cangkok ditempatkan kembali di rongga dada bagian atas'
    ],
    answerIndex: 1,
    explanation:
      'Transplantasi ginjal (ditempatkan di fosa iliaka) memberi kualitas hidup terbaik, keberhasilan lebih tinggi bila donor hidup dilakukan sebelum dialisis dimulai, dan biaya pemeliharaannya sekitar sepertiga biaya dialisis kronis.',
    topicTag: 'Bab VI · Transplantasi Ginjal'
  },
  {
    id: 45,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Skrining Gejala Berkala di Klinik Paliatif',
    patientSpeech: '“Selama ini saya kira gatal, lelah, dan susah tidur itu hal biasa—ternyata bisa dinilai skalanya ya, Ns.?”',
    nurseSpeech: '“Ya! Dengan instrumen standar skala 0–10 khusus ginjal, 10 domain gejala Bapak terpantau objektif.”',
    question:
      '45. Perawat paliatif ingin melakukan pengkajian beban gejala multidimensi (fisik dan psikologis skala 0–10) secara berkala pada pasien PGK Stadium 5. Instrumen standar yang paling tepat digunakan adalah:',
    options: [
      'Glasgow Coma Scale (GCS)',
      'Indeks Barthel',
      'Skala Braden',
      'Edmonton Symptom Assessment System Revised: Renal (ESAS-r: Renal)',
      'Mini-Mental State Examination (MMSE)'
    ],
    answerIndex: 3,
    explanation:
      'ESAS-r: Renal merupakan instrumen standar nefrologi paliatif yang menilai 10 domain gejala (nyeri, lelah, mengantuk, mual, nafsu makan, sesak, depresi, cemas, kesejahteraan, pruritus/tidur) pada skala 0–10.',
    topicTag: 'Bab VII · Instrumen ESAS-r: Renal'
  },
  {
    id: 46,
    category: 'KASUS',
    role: 'DOCTOR',
    sceneTitle: 'Diskusi Etis Penghentian Dialisis (ACP)',
    patientSpeech: '“Saya sadar penuh dan sudah berpikir matang—saya merasa beban dialisis sudah melampaui manfaatnya bagi saya.”',
    nurseSpeech: '“Perawat memfasilitasi komunikasi terapeutik yang etis bersama Dokter dan keluarga tanpa menghakimi.”',
    question:
      '46. Tn. W (58 tahun, ESRD) dengan kapasitas pengambilan keputusan utuh menyatakan ingin menghentikan terapi dialisis karena beban terapi telah melampaui manfaatnya. Langkah etis dan klinis yang paling tepat adalah:',
    options: [
      'Memastikan kapasitas pengambilan keputusan pasien, melakukan diskusi terbuka bersama tim medis dan keluarga, lalu beralih ke perawatan kenyamanan menjelang ajal (end-of-life comfort care) bila keputusan final',
      'Menolak keras keinginan pasien karena penghentian dialisis dilarang secara mutlak',
      'Langsung menghentikan dialisis secara sepihak tanpa melibatkan dokter dan keluarga',
      'Memaksa pasien tetap cuci darah dengan ancaman administratif',
      'Mengabaikan pernyataan pasien hingga pasien mengalami penurunan kesadaran'
    ],
    answerIndex: 0,
    explanation:
      'Penghentian dialisis (withdrawal from dialysis) dipertimbangkan secara etis setelah memastikan kapasitas keputusan pasien/arahan lanjutan keluarga dan diskusi bersama tim, lalu fokus beralih ke kenyamanan akhir hayat dan dukungan dukacita.',
    topicTag: 'Bab VI · Etika Penghentian Dialisis'
  },
  {
    id: 47,
    category: 'KASUS',
    role: 'NURSE',
    sceneTitle: 'Evaluasi Kartu Saku Tanda Bahaya di Rumah',
    patientSpeech: '“Ns., kalau di rumah muncul keluhan mana yang membuat saya harus langsung ke IGD?”',
    nurseSpeech: '“Mari kita uji pemahaman Ibu lewat metode teach-back mengenai tanda bahaya darurat ESRD!”',
    question:
      '47. Keluarga Ny. Y (pasien ESRD) telah mendapatkan edukasi kartu saku tanda bahaya. Keluhan berikut yang paling wajib segera dilaporkan ke fasilitas kesehatan darurat adalah:',
    options: [
      'Kulit sedikit kering di lengan setelah mandi',
      'Rasa lelah ringan satu jam setelah sesi hemodialisis',
      'Sesak napas mendadak saat berbaring atau terbangun malam hari karena sesak (ortopnea)',
      'Mulut terasa sedikit haus pada siang hari yang terik',
      'Mengantuk sebentar setelah makan siang'
    ],
    answerIndex: 2,
    explanation:
      'Sesak napas mendadak/ortopnea menandakan kelebihan cairan berat atau edema paru akut. Tanda bahaya lain: kelemahan otot/palpitasi (hiperkalemia), bau amonia menyengat/muntah hebat, demam/nyeri akses, dan hilangnya thrill.',
    topicTag: 'Bab VII & VIII · Tanda Bahaya'
  },
  {
    id: 48,
    category: 'KASUS',
    role: 'DOCTOR',
    sceneTitle: 'Interpretasi AGD Perawat & Dokter Sp.PD',
    patientSpeech: '“Napas saya terasa dalam dan cepat sekali sejak pagi, hasil cek darah arteri saya bagaimana?”',
    nurseSpeech: '“pH 7,28, HCO3- 17 mEq/L, dan PCO2 menurun—perawat memantau pola napas Kussmaul dan kolaborasi koreksi alkali.”',
    question:
      '48. Ny. U (50 tahun, PGK stadium 5) tampak bernapas cepat dan dalam (Kussmaul) dengan hasil AGD: pH 7,28, HCO3- 17 mEq/L, dan PCO2 menurun. Interpretasi dan tindakan kolaboratif yang paling tepat adalah:',
    options: [
      'Alkalosis respiratorik; berikan obat sedatif dosis tinggi',
      'Alkalosis metabolik; hentikan seluruh asupan cairan',
      'Asidosis respiratorik murni; cukup berikan oksigen tanpa pemantauan',
      'Asidosis metabolik tidak terkompensasi; hentikan semua pengobatan',
      'Asidosis metabolik dengan kompensasi respiratorik; pantau pola napas ketat dan kolaborasi pemberian natrium bikarbonat sesuai indikasi'
    ],
    answerIndex: 4,
    explanation:
      'pH < 7,35 dan HCO3- < 20 mEq/L menunjukkan asidosis metabolik, sementara penurunan PCO2 mencerminkan kompensasi hiperventilasi (Kussmaul). Indikasi koreksi alkali (NaHCO3) mencegah perburukan hiperkalemia.',
    topicTag: 'Bab V & VI · AGD & Asidosis'
  },
  {
    id: 49,
    category: 'KASUS',
    role: 'DIETITIAN',
    sceneTitle: 'Analisis Kasus Malnutrisi Perawat & Ahli Gizi',
    patientSpeech: '“Saya selalu mual melihat makanan, hanya habis setengah porsi, dan berat badan turun 4 kg dalam 2 bulan.”',
    nurseSpeech: '“Albumin serum 2,8 g/dL—Perawat dan Ahli Gizi merancang intervensi porsi kecil hangat serta oral hygiene.”',
    question:
      '49. Ny. Z (42 tahun, pasien hemodialisis) memiliki kadar albumin serum 2,8 g/dL, hanya mampu menghabiskan setengah porsi makan karena mual, dan berat badan turun 4 kg dalam 2 bulan. Diagnosis keperawatan prioritas yang paling sesuai adalah:',
    options: [
      'Hipervolemia',
      'Defisit nutrisi (SDKI D.0019)',
      'Intoleransi aktivitas',
      'Nyeri kronis',
      'Kesiapan peningkatan koping keluarga'
    ],
    answerIndex: 1,
    explanation:
      'Albumin < 3,5 g/dL (hipoalbuminemia), penurunan berat badan bermakna, dan asupan makan tidak adekuat karena mual uremik menegakkan Defisit Nutrisi (SDKI D.0019) dengan SIKI Manajemen Nutrisi (I.03119).',
    topicTag: 'Bab VII · Defisit Nutrisi (D.0019)'
  },
  {
    id: 50,
    category: 'KASUS',
    role: 'PHARMACIST',
    sceneTitle: 'Keperawatan Gerontologis & Farmasi Klinis',
    patientSpeech: '“Di usia 76 tahun ini saya minum banyak obat jantung dan ginjal, apakah dosisnya sama seperti anak muda?”',
    nurseSpeech: '“Pada lansia ESRD klirens ginjal sangat menurun—Perawat dan Apoteker memantau ketat dosis serta tanda toksisitas.”',
    question:
      '50. Tn. Y (76 tahun, gagal ginjal stadium terminal) mendapat beberapa obat yang sebagian besar dieliminasi melalui ginjal. Pertimbangan keperawatan gerontologis dan kolaborasi farmasi klinis yang paling tepat adalah:',
    options: [
      'Memberikan dosis standar dewasa muda agar efek terapi tercapai cepat',
      'Menghentikan semua obat secara sepihak karena pasien sudah lanjut usia',
      'Memberikan obat tanpa memantau efek samping karena pasien rutin dialisis',
      'Melakukan penyesuaian dosis yang ketat bersama dokter/apoteker, memantau efek toksik obat, serta memantau komorbiditas kardiovaskular dan serebrovaskular secara berkala',
      'Mengganti seluruh obat resep dengan ramuan herbal bebas tanpa konsultasi'
    ],
    answerIndex: 3,
    explanation:
      'Sesuai pertimbangan gerontologis pada ESRD, penurunan aliran darah ginjal dan bersihan obat meningkatkan risiko toksisitas farmakologis sehingga wajib dilakukan penyesuaian dosis ketat dan pemantauan komorbiditas berkala.',
    topicTag: 'Bab VII · Gerontologi & Farmakologi'
  }
];
