export interface ChapterMeta {
  id: number;
  code: string;
  shortTitle: string;
  fullTitle: string;
  focusOutcome: string;
}

export const MODULE_CHAPTERS_META: ChapterMeta[] = [
  {
    id: 1,
    code: 'Bab I',
    shortTitle: 'Pendahuluan & Paliatif',
    fullTitle: 'Bab I. Pendahuluan dan Landasan Konseptual Perawatan Paliatif',
    focusOutcome: 'Epidemiologi Riskesdas, koping, spiritualitas, 5 pilar paliatif nefrologi'
  },
  {
    id: 2,
    code: 'Bab II',
    shortTitle: 'Anatomi & WET BREAD',
    fullTitle: 'Bab II. Anatomi dan Fisiologi Sistem Perkemihan',
    focusOutcome: 'Struktur makroskopis, fisiologi 5 segmen nefron, kerangka WET BREAD'
  },
  {
    id: 3,
    code: 'Bab III',
    shortTitle: 'Stadium KDOQI & Fase',
    fullTitle: 'Bab III. Definisi dan Klasifikasi Stadium PGK hingga Gagal Ginjal Terminal',
    focusOutcome: 'Kriteria KDOQI Stadium 1–5, 4 fase klinis penurunan cadangan ginjal'
  },
  {
    id: 4,
    code: 'Bab IV',
    shortTitle: 'Etiologi & Pathway',
    fullTitle: 'Bab IV. Etiologi, Faktor Risiko, dan Patofisiologi ESRD',
    focusOutcome: '8 kelompok etiologi, hipotesis nefron utuh, aktivasi RAAS, 3 jalur pathway'
  },
  {
    id: 5,
    code: 'Bab V',
    shortTitle: 'Manifestasi & Penunjang',
    fullTitle: 'Bab V. Manifestasi Klinis, Komplikasi, dan Pemeriksaan Penunjang',
    focusOutcome: 'Sindrom uremia 8 sistem organ, komplikasi fatal, lab & USG contracted kidneys'
  },
  {
    id: 6,
    code: 'Bab VI',
    shortTitle: 'Terapi & Paliatif ESRD',
    fullTitle: 'Bab VI. Penatalaksanaan Medis, Konservatif, dan Pendekatan Paliatif',
    focusOutcome: 'Nutrisi & cairan, farmakologi, RRT, manajemen gejala paliatif, ACP'
  },
  {
    id: 7,
    code: 'Bab VII',
    shortTitle: 'Askep SDKI–SLKI–SIKI',
    fullTitle: 'Bab VII. Proses Asuhan Keperawatan Paliatif pada Pasien ESRD',
    focusOutcome: '11 Pola Gordon, studi kasus Ny. L SOAPIER, AV shunt, matriks SDKI-SLKI-SIKI, ESAS-r'
  },
  {
    id: 8,
    code: 'Bab VIII',
    shortTitle: 'Kasus Tuan B & LK',
    fullTitle: 'Bab VIII. Studi Kasus Tuan B, Lembar Kerja (LK 1–LK 5), & Daftar Pustaka',
    focusOutcome: 'Analisis kasus Tuan B (58 th), metode teach-back, rubrik penilaian'
  }
];

export const WET_BREAD_ITEMS = [
  {
    letter: 'W',
    label: 'Water balance',
    physiology: 'Mengatur osmolalitas cairan tubuh melalui mekanisme pemekatan dan pengenceran urin.',
    failureImpact: 'Retensi air, edema perifer (tungkai, periorbital, sakrum), dan edema paru akut.'
  },
  {
    letter: 'E',
    label: 'Electrolyte balance',
    physiology: 'Menjaga kadar natrium, kalium, kalsium, fosfat, dan magnesium dalam rentang fisiologis sempit.',
    failureImpact: 'Hiperkalemia (risiko aritmia fatal), hiponatremia dilusional, dan hiperfosfatemia.'
  },
  {
    letter: 'T',
    label: 'Toxin removal',
    physiology: 'Mengekskresikan produk akhir metabolisme protein dan limbah nitrogen (ureum, kreatinin, asam urat).',
    failureImpact: 'Sindrom uremia atau azotemia yang bersifat toksik terhadap seluruh sistem organ.'
  },
  {
    letter: 'B',
    label: 'Blood pressure control',
    physiology: 'Mengendalikan tekanan darah jangka panjang melalui pengaturan volume ekstraseluler, ekskresi Na+, dan tonus vaskular.',
    failureImpact: 'Hipertensi sekunder renalis yang sulit dikendalikan dan memperberat beban kerja jantung.'
  },
  {
    letter: 'R',
    label: 'Renin formation',
    physiology: 'Sel jukstaglomerular mensekresikan enzim renin untuk mengaktifkan sistem RAAS saat perfusi ginjal menurun.',
    failureImpact: 'Aktivasi RAAS kronis yang memicu vasokonstriksi sistemik dan retensi natrium-air berlebih.'
  },
  {
    letter: 'E2',
    displayLetter: 'E',
    label: 'Erythropoietin',
    physiology: 'Mensekresikan hormon eritropoietin (EPO) untuk merangsang pembentukan eritrosit (eritropoiesis) di sumsum tulang.',
    failureImpact: 'Anemia normositik normokromik kronis, pucat, kelelahan, dan intoleransi aktivitas.'
  },
  {
    letter: 'A',
    label: 'Acid-base balance',
    physiology: 'Mengekskresikan beban asam berupa ion H+ dan amonia (NH3) serta mereabsorpsi bikarbonat (HCO3-).',
    failureImpact: 'Asidosis metabolik dengan kompensasi hiperventilasi (pernapasan Kussmaul).'
  },
  {
    letter: 'D',
    label: 'Vitamin D metabolism',
    physiology: 'Mengubah vitamin D menjadi bentuk aktif kalsitriol untuk penyerapan kalsium di saluran cerna dan mineralisasi tulang.',
    failureImpact: 'Hipokalsemia, hiperparatiroidisme sekunder, dan penyakit tulang uremik (renal osteodystrophy).'
  }
];

export const NEPHRON_SEGMENTS = [
  {
    segment: 'Korpuskulum Renalis (Glomerulus & Kapsula Bowman)',
    activity: 'Filtrasi plasma bebas protein berdasarkan tekanan hidrostatik kapiler glomerulus (55–60 mmHg) melawan tekanan onkotik plasma dan kapsula Bowman.',
    implication: 'Penurunan LFG (GFR), proteinuria atau albuminuria, dan hematuria akibat kerusakan sawar filtrasi.'
  },
  {
    segment: 'Tubulus Kontortus Proksimal',
    activity: 'Reabsorpsi wajib 65–70% air dan natrium, seluruh glukosa & asam amino, bikarbonat (HCO3-), serta fosfat; sekresi asam organik dan obat.',
    implication: 'Asidosis tubulus proksimal, gangguan regulasi fosfat, dan risiko akumulasi obat ekskresi renal.'
  },
  {
    segment: 'Lengkung Henle (Desendens & Asendens)',
    activity: 'Mekanisme countercurrent multiplier yang membentuk gradien osmotik hipertonik di medula ginjal.',
    implication: 'Ketidakmampuan memekatkan atau mengencerkan urin normal sehingga timbul isostenuria dan nokturia.'
  },
  {
    segment: 'Tubulus Kontortus Distal',
    activity: 'Reabsorpsi selektif Na+ dan Cl-, pengaturan reabsorpsi kalsium oleh PTH, serta fungsi makula densa dalam umpan balik tubuloglomerular.',
    implication: 'Gangguan homeostasis kalsium dan aktivasi berlebihan sistem renin-angiotensin-aldosterone (RAAS).'
  },
  {
    segment: 'Tubulus Kolektivus',
    activity: 'Pengaturan akhir air oleh ADH, reabsorpsi Na+ dan sekresi K+ oleh aldosteron, serta sekresi ion H+.',
    implication: 'Hiperkalemia, retensi natrium dan air (edema), serta asidosis metabolik akibat gagal ekskresi asam.'
  }
];

export const KDOQI_STAGES = [
  {
    stage: 'Stadium 1',
    gfrRange: '≥ 90',
    minGfr: 90,
    maxGfr: 125,
    desc: 'Kerusakan ginjal dengan fungsi normal atau meningkat (90–100%). Umumnya asimtomatik, ditandai albuminuria persisten atau kelainan struktural.'
  },
  {
    stage: 'Stadium 2',
    gfrRange: '60 – 89',
    minGfr: 60,
    maxGfr: 89,
    desc: 'Penurunan ringan LFG (60–89%). Tekanan darah mulai meningkat; kapasitas cadangan ginjal mulai berkurang namun kompensasi nefron masih baik.'
  },
  {
    stage: 'Stadium 3a',
    gfrRange: '45 – 59',
    minGfr: 45,
    maxGfr: 59,
    desc: 'Penurunan ringan sampai sedang LFG. Mulai muncul hiperfosfatemia, hipokalsemia, anemia ringan, dan hiperparatiroidisme sekunder.'
  },
  {
    stage: 'Stadium 3b',
    gfrRange: '30 – 44',
    minGfr: 30,
    maxGfr: 44,
    desc: 'Penurunan sedang sampai berat LFG. Anemia, hipertensi, gangguan mineral-tulang, dan hiperhomosisteinemia semakin nyata.'
  },
  {
    stage: 'Stadium 4',
    gfrRange: '15 – 29',
    minGfr: 15,
    maxGfr: 29,
    desc: 'Penurunan berat LFG. Risiko malnutrisi energi-protein, asidosis metabolik, hiperkalemia, dislipidemia; tahap persiapan RRT & Advance Care Planning.'
  },
  {
    stage: 'Stadium 5 (ESRD)',
    gfrRange: '< 15 atau dialisis',
    minGfr: 0,
    maxGfr: 14,
    desc: 'Gagal ginjal stadium terminal (< 15% fungsi). Sindrom uremia berat, hipervolemia, gagal jantung, perikarditis; indikasi RRT & perawatan paliatif terpadu.'
  }
];

export const ETIOLOGY_GROUPS = [
  {
    group: '1. Metabolik dan Endokrin',
    examples: 'Diabetes melitus tidak terkontrol (nefropati diabetik), gout, hiperparatiroidisme, amiloidosis.',
    mechanism: 'Gangguan metabolisme dan penimbunan zat abnormal yang merusak membran glomerulus serta tubulus.'
  },
  {
    group: '2. Vaskular Hipertensif',
    examples: 'Hipertensi kronis tidak terkontrol, nefrosklerosis, stenosis arteri renalis.',
    mechanism: 'Peningkatan tekanan intraglomerular serta iskemia jaringan akibat penurunan perfusi darah ginjal.'
  },
  {
    group: '3. Peradangan Glomerulus',
    examples: 'Glomerulonefritis akut maupun kronis.',
    mechanism: 'Inflamasi imunologis persisten dan pembentukan jaringan parut (sklerosis) pada glomeruli.'
  },
  {
    group: '4. Infeksi Saluran Kemih & Parenkim',
    examples: 'Pielonefritis kronis, ISK berulang, patogen resisten seperti Klebsiella pneumoniae.',
    mechanism: 'Infeksi bakteri kronis yang merusak parenkim ginjal dan sistem pelvikalises.'
  },
  {
    group: '5. Obstruktif (Postrenal)',
    examples: 'Batu ginjal (kalkuli), neoplasma, fibrosis retroperitoneal, pembesaran prostat, striktur uretra.',
    mechanism: 'Hambatan aliran urin memicu peningkatan tekanan balik, hidronefrosis, dan atrofi nefron.'
  },
  {
    group: '6. Jaringan Ikat & Autoimun',
    examples: 'Lupus eritematosus sistemik (lupus nefritis), poliarteritis nodosa, sklerosis sistemik progresif.',
    mechanism: 'Deposisi kompleks imun dan vaskulitis pada kapiler glomerulus serta pembuluh darah ginjal.'
  },
  {
    group: '7. Kongenital & Herediter',
    examples: 'Penyakit ginjal polikistik (Polycystic Kidney Disease / PKD), asidosis tubulus ginjal.',
    mechanism: 'Pertumbuhan kista berisi cairan yang mendesak dan menggantikan jaringan nefron fungsional.'
  },
  {
    group: '8. Nefropati Toksik & Lingkungan',
    examples: 'Penyalahgunaan analgesik, OAINS (NSAID), aminoglikosida, kontras IV, logam berat (Pb, Hg, Cd, Cr6+).',
    mechanism: 'Toksisitas seluler langsung terhadap epitel tubulus renalis dan gangguan hemodinamik glomerulus.'
  }
];

export const ORGAN_MANIFESTATIONS = [
  {
    organ: 'Perkemihan',
    signs: 'Hematuria, albuminuria (urin berbusa), urin keruh, nyeri berkemih, poliuria awal → nokturia → oliguria hingga anuria.',
    mechanism: 'Kerusakan membran filtrasi glomerulus, hilangnya pemekatan urin tubular, dan penurunan drastis LFG.'
  },
  {
    organ: 'Kardiovaskular',
    signs: 'Hipertensi, edema tungkai/periorbital/sakrum, distensi vena jugularis, pericardial friction rub, gagal jantung.',
    mechanism: 'Retensi natrium-air, kelebihan volume cairan, aktivasi RAAS, dan iritasi perikardium oleh toksin uremik.'
  },
  {
    organ: 'Pernapasan',
    signs: 'Dispnea, ortopnea, ronki basah (crackles), sputum kental, takipnea, pernapasan Kussmaul, pleuritis uremik.',
    mechanism: 'Akumulasi cairan alveoli (edema paru) mengganggu difusi oksigen, serta hiperventilasi kompensasi asidosis.'
  },
  {
    organ: 'Gastrointestinal',
    signs: 'Anoreksia, mual, muntah, cegukan, bau napas amonia (uremic fetor), rasa logam, ulserasi mukosa, konstipasi/diare, perdarahan GI.',
    mechanism: 'Penguraian ureum menjadi amonia oleh bakteri saliva/saluran cerna dan iritasi toksik uremia pada mukosa.'
  },
  {
    organ: 'Hematologi',
    signs: 'Konjungtiva anemis, wajah/mukosa pucat, kelemahan fisik, ekimosis, petekie, purpura, epistaksis.',
    mechanism: 'Defisiensi eritropoietin, pemendekan usia eritrosit, dan disfungsi trombosit akibat lingkungan uremik.'
  },
  {
    organ: 'Integumen',
    signs: 'Kulit kering bersisik, warna keabu-abuan/kekuningan, pruritus uremik (gatal hebat), kuku rapuh, rambut tipis.',
    mechanism: 'Atrofi kelenjar keringat & sebasea serta penumpukan kristal kalsium-fosfat dan toksin uremik di subkutan.'
  },
  {
    organ: 'Neurologis & Psikiatrik',
    signs: 'Kelelahan berat, sulit konsentrasi, letargi, konfusi, tremor, asteriksis, rasa terbakar di telapak kaki, restless legs, kejang.',
    mechanism: 'Ensefalopati uremik akibat penimbunan toksin nitrogen, ketidakseimbangan elektrolit, dan edema serebral.'
  },
  {
    organ: 'Muskuloskeletal & Reproduksi',
    signs: 'Nyeri pinggang/punggung, kram otot, nyeri tulang, fraktur patologis, foot drop, amenorea, atrofi testis, penurunan libido.',
    mechanism: 'Renal osteodystrophy, neuropati motorik, gangguan aksis hipotalamus-hipofisis-gonad, dan hiperprolaktinemia.'
  }
];

export const DIAGNOSTIC_TESTS = [
  {
    test: 'Darah Lengkap & LED',
    finding: 'Hb menurun (< 7–8 g/dL tanpa EPO), hematokrit rendah, retikulosit rendah, LED meningkat.',
    implication: 'Anemia normositik normokromik akibat defisiensi EPO; LED naik diperberat anemia & hipoalbuminemia.'
  },
  {
    test: 'Kreatinin Serum & LFG',
    finding: 'Kreatinin meningkat progresif; LFG < 15 mL/menit/1,73 m² pada PGK Stadium 5.',
    implication: 'Indikator paling sensitif penurunan massa nefron (diproduksi konstan dari otot). Klirens 24 jam ukur LFG.'
  },
  {
    test: 'Ureum (BUN)',
    finding: 'Meningkat tinggi (> 50 sampai 150 mg/dL pada sindrom uremia).',
    implication: 'Dipengaruhi asupan protein, demam, perdarahan GI, obstruksi. Rasio normal ureum:kreatinin ~20:1.'
  },
  {
    test: 'Elektrolit Serum',
    finding: 'Hiperkalemia (> 5,0–5,5 mEq/L), hiponatremia dilusional, hipokalsemia, hiperfosfatemia.',
    implication: 'Hiperkalemia berisiko aritmia fatal (EKG T runcing, QRS lebar); perawat wajib pantau EKG dan segera lapor.'
  },
  {
    test: 'Analisis Gas Darah (AGD)',
    finding: 'pH < 7,35; HCO3- < 20 mEq/L; PCO2 menurun.',
    implication: 'Asidosis metabolik terkompensasi sebagian oleh hiperventilasi (pernapasan Kussmaul).'
  },
  {
    test: 'Albumin & Kimia Klinik',
    finding: 'Albumin < 3,5 g/dL, alkali fosfatase meningkat, hipertrigliseridemia.',
    implication: 'Hipoalbuminemia menandakan malnutrisi energi-protein; alkali fosfatase naik tanda gangguan tulang.'
  },
  {
    test: 'Urinalisis',
    finding: 'Proteinuria/albuminuria persisten, hematuria, silinder urin.',
    implication: 'Identifikasi kerusakan sawar filtrasi glomerulus dan infeksi saluran kemih penyerta.'
  },
  {
    test: 'USG Ginjal & Pencitraan',
    finding: 'Kedua ginjal mengecil (contracted kidneys), korteks menipis & hiperekoik, batas korteks-medula kabur.',
    implication: 'Membedakan PGK ireversibel dari gagal ginjal akut. Hindari penggunaan media kontras intravena.'
  }
];

export const PALLIATIVE_SYMPTOM_MANAGEMENT = [
  {
    symptom: 'Nyeri Kronis & Neuropatik',
    nonPharm: 'Pengkajian skala nyeri berkala, posisi nyaman, kompres hangat/dingin, relaksasi napas dalam, distraksi, terapi musik/murottal.',
    pharm: 'Hindari OAINS (nefrotoksik & perdarahan GI). Parasetamol sesuai dosis. Hindari morfin & kodein (metabolit neurotoksik); pilih fentanil atau hidromorfon dosis terukur.'
  },
  {
    symptom: 'Pruritus Uremik (Gatal)',
    nonPharm: 'Pelembap/emolien bebas pewangi rutin, mandi air suam-suam kuku (hindari air panas), sabun lembut pH seimbang, potong kuku pendek.',
    pharm: 'Optimalkan adekuasi dialisis, kendalikan fosfat & PTH, emolien topikal, antihistamin sedatif dosis rendah, atau gabapentin dosis rendah pascadialisis.'
  },
  {
    symptom: 'Mual, Muntah, & Anoreksia',
    nonPharm: 'Porsi makan kecil tapi sering, sajikan hangat tidak berbau menyengat, oral hygiene rutin untuk kurangi rasa logam dan uremic fetor.',
    pharm: 'Evaluasi adekuasi dialisis & asidosis; antiemetik (ondansetron/metoklopramid dengan penyesuaian dosis ESRD); PPI bila gastritis uremik.'
  },
  {
    symptom: 'Dispnea & Kelebihan Cairan',
    nonPharm: 'Posisi semi-Fowler atau high-Fowler, pembatasan ketat cairan & natrium, pantau balance cairan dan BB harian, latihan napas terarah.',
    pharm: 'Ultrafiltrasi hemodialisis/CAPD, diuretik loop sesuai sisa fungsi urin, oksigenasi sesuai saturasi klinis.'
  },
  {
    symptom: 'Kelelahan (Fatigue) & Gangguan Tidur',
    nonPharm: 'Konservasi energi (jadwalkan aktivitas prioritas saat energi optimal), latihan ringan terprogram, sleep hygiene, manajemen cemas.',
    pharm: 'Koreksi anemia dengan EPO & besi, evaluasi elektrolit, tata laksana restless legs syndrome.'
  }
];

export const SDKI_MATRIX = [
  {
    sdki: 'Kesiapan Peningkatan Kesejahteraan Spiritual (D.0082)',
    slki: 'Status Spiritual (L.09091) membaik: verbalisasi makna hidup, kemampuan ibadah/doa, ketenangan batin, dan interaksi pembimbing rohani meningkat.',
    siki: 'Dukungan Spiritual (I.09276): identifikasi praktik spiritual, fasilitasi ibadah/doa/kitab suci, beri ruang ekspresi makna sakit, kolaborasi rohaniawan/ustadz.'
  },
  {
    sdki: 'Hipervolemia (D.0022)',
    slki: 'Keseimbangan Cairan (L.03020) meningkat: edema perifer/periorbital menurun, bebas dispnea/ronki, TD & BB intradialitik terkendali.',
    siki: 'Manajemen Hipervolemia (I.03114): periksa tanda ortopnea/edema/JVP/ronki, monitor intake-output ketat, timbang BB tiap pagi, batasi cairan & garam, kolaborasi dialisis.'
  },
  {
    sdki: 'Defisit Nutrisi (D.0019)',
    slki: 'Status Nutrisi (L.03030) membaik: porsi makan dihabiskan meningkat, mual/muntah menurun, albumin serum & massa otot terpelihara.',
    siki: 'Manajemen Nutrisi (I.03119): identifikasi status nutrisi & alergi, porsi kecil tapi sering hangat, oral hygiene sebelum makan, kolaborasi ahli gizi.'
  },
  {
    sdki: 'Intoleransi Aktivitas (D.0056)',
    slki: 'Toleransi Aktivitas (L.05047) meningkat: keluhan lelah menurun, kemudahan aktivitas harian meningkat, nadi & napas stabil.',
    siki: 'Manajemen Energi (I.05178): identifikasi penyebab kelelahan (anemia/uremia/nyeri), monitor tidur, aktivitas bertahap sesuai toleransi, libatkan keluarga.'
  },
  {
    sdki: 'Nyeri Kronis (D.0078)',
    slki: 'Tingkat Nyeri (L.08066) menurun: nyeri pinggang/tulang/neuropatik menurun, meringis & gelisah berkurang, kualitas tidur membaik.',
    siki: 'Manajemen Nyeri (I.08238): kaji PQRST nyeri, relaksasi napas dalam/kompres hangat/distraksi, fasilitasi tidur, kolaborasi analgetik aman ginjal.'
  },
  {
    sdki: 'Kesiapan Peningkatan Koping Keluarga (D.0090)',
    slki: 'Status Koping Keluarga (L.09088) membaik: keterlibatan keluarga, manajemen stres rumah, dan komunikasi terbuka meningkat.',
    siki: 'Dukungan Koping Keluarga (I.09260): dengarkan kekhawatiran secara empatik, fasilitasi shared decision making, edukasi tanda bahaya & diet, beri apresiasi keluarga.'
  }
];

export const ESASR_DOMAINS = [
  { id: 'pain', name: 'Nyeri (Pain)', guide: 'Nyeri pinggang, punggung, tulang, akses vaskular, atau rasa terbakar/kesemutan di kaki.' },
  { id: 'tiredness', name: 'Kelelahan (Tiredness / Fatigue)', guide: 'Seberapa berat rasa lemas atau kurang bertenaga sebelum maupun sesudah sesi dialisis.' },
  { id: 'drowsiness', name: 'Rasa Mengantuk (Drowsiness)', guide: 'Mengantuk berlebihan atau penurunan kewaspadaan siang hari (waspada ensefalopati uremik).' },
  { id: 'nausea', name: 'Mual (Nausea)', guide: 'Mual, hilang selera makan, atau muntah terutama saat bangun pagi/menjelang dialisis.' },
  { id: 'appetite', name: 'Nafsu Makan (Lack of Appetite)', guide: 'Penurunan selera makan 24 jam terakhir, rasa logam, atau sariawan mulut.' },
  { id: 'sob', name: 'Sesak Napas (Shortness of Breath)', guide: 'Sesak saat aktivitas ringan, berbaring telentang (ortopnea), atau terbangun malam hari.' },
  { id: 'depression', name: 'Depresi / Kesedihan', guide: 'Murung, putus asa, kehilangan minat, atau merasa menjadi beban keluarga.' },
  { id: 'anxiety', name: 'Kecemasan (Anxiety)', guide: 'Gelisah, takut prosedur medis, atau cemas memikirkan kelanjutan pengobatan & masa depan keluarga.' },
  { id: 'wellbeing', name: 'Kesejahteraan Umum (Well-being)', guide: 'Perasaan keseluruhan pasien terhadap kondisi kesehatan dan kualitas hidup hari ini.' },
  { id: 'pruritus', name: 'Pruritus & Gangguan Tidur', guide: 'Seberapa mengganggu rasa gatal kulit (pruritus uremik) dan kesulitan tidur malam.' }
];

export const REFERENCES_LIST = [
  'Armiyati, Y., Wuryanto, E., & Sukraeny, N. (2016). Manajemen psikososial dan spiritual pasien penyakit ginjal kronik yang menjalani hemodialisis. Prosiding Seminar Nasional Keperawatan.',
  'Black, J. M., & Hawks, J. H. (2009). Medical-Surgical Nursing: Clinical Management for Positive Outcomes (8th ed.). St. Louis: Saunders Elsevier.',
  'Hinkle, J. L., & Cheever, K. H. (2015). Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (13th ed., Vol. 2, pp. 1325–1328). New Delhi: Wolters Kluwer.',
  'Insani, A. A., et al. (2019). Hubungan lama menjalani hemodialisis dengan status nutrisi pada pasien PGK di Instalasi Hemodialisa RSUD Dr. H. Abdul Moeloek Lampung. Jurnal Majority, 8(1), 55–59.',
  'Kementerian Kesehatan Republik Indonesia. (2019). Laporan Nasional Riset Kesehatan Dasar (Riskesdas) 2018. Jakarta: Badan Litbangkes.',
  'Muzaenah, T., & Makiyah, S. N. N. (2018). Pentingnya aspek spiritual pada pasien gagal ginjal kronik dengan hemodialisa: A literature review. Herb-Medicine Journal, 1(2).',
  'Naalweh, K. S., Barakat, M. A., Sweileh, M. W., Al-Jabi, S. W., Sweileh, W. M., & Zyoud, S. H. (2017). Treatment adherence and perception in patients on maintenance hemodialysis. BMC Nephrology, 18(1), 178.',
  'Nuraeni, A., Nurhidayah, I., Hidayati, N., Windani Mambang Sari, C., & Mirwanti, R. (2015). Kebutuhan spiritual pada pasien kanker dan penyakit terminal. Jurnal Keperawatan Padjadjaran, 3(2), 57–66.',
  'Siregar, C. T. (2020). Buku Ajar Manajemen Komplikasi Pasien Hemodialisa. Yogyakarta: Deepublish.',
  'Suganthi, S., Porkodi, A., & Geetha, P. (2020). Assess the illness perception and treatment adherence among patients with end-stage renal disease. Iranian Journal of Nursing and Midwifery Research, 25(1), 12–17.',
  'Tessy, A. (2009). Komplikasi dan klasifikasi derajat penyakit ginjal kronis. Dalam Buku Ajar Ilmu Penyakit Dalam. Jakarta: Interna Publishing.',
  'World Health Organization. (2018). Integrating Palliative Care and Symptom Relief into Primary Health Care. Geneva: WHO.',
  'Zuliani, et al. (2021). Gangguan pada Sistem Perkemihan. Medan: Yayasan Kita Menulis.'
];
