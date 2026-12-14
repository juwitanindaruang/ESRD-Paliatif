export type RoleId =
  | 'PATIENT'
  | 'NURSE'
  | 'HD_NURSE'
  | 'DOCTOR'
  | 'DIETITIAN'
  | 'PHARMACIST'
  | 'CHAPLAIN';

export interface RobloxCharacterProfile {
  id: RoleId;
  shortName: string;
  fullName: string;
  unit: string;
  code: string;
  hatColor: string;
  hatAccent?: string;
  headColor: string;
  torsoColor: string;
  torsoTextColor: string;
  armColor: string;
  legColor: string;
  headgearType: 'nurse_cap' | 'hd_visor' | 'doctor_mirror' | 'diet_cap' | 'pharm_cap' | 'kufi' | 'patient_band';
  hasStethoscope?: boolean;
  focusRole: string;
  sampleQuote: string;
  nursingSynergy: string;
}

export const ROBLOX_ROLES: Record<RoleId, RobloxCharacterProfile> = {
  PATIENT: {
    id: 'PATIENT',
    shortName: 'Pasien ESRD',
    fullName: 'Tn. B / Ny. L (Pasien PGK Stadium 5)',
    unit: 'Unit Paliatif & Hemodialisis',
    code: 'Px',
    hatColor: '#f59e0b',
    headColor: '#fde047',
    torsoColor: '#3b82f6',
    torsoTextColor: '#ffffff',
    armColor: '#fde047',
    legColor: '#475569',
    headgearType: 'patient_band',
    focusRole: 'Subjek utama asuhan berpusat pada pasien & keluarga (Patient- and Family-Centered Care).',
    sampleQuote: '“Saya sering lelah, gatal, dan cemas memikirkan keluarga—terima kasih Ns. sudah mendampingi saya.”',
    nursingSynergy: 'Pasien dan keluarga dilibatkan aktif dalam pengambilan keputusan bersama (shared decision making) dan edukasi teach-back.'
  },
  NURSE: {
    id: 'NURSE',
    shortName: 'Perawat Paliatif',
    fullName: 'Ns. Ayu, S.Kep (Perawat Paliatif Utama)',
    unit: 'Keperawatan Paliatif & Medikal Bedah',
    code: 'Ns',
    hatColor: '#ffffff',
    hatAccent: '#dc2626',
    headColor: '#fde047',
    torsoColor: '#0d9488',
    torsoTextColor: '#ffffff',
    armColor: '#0d9488',
    legColor: '#0f4c81',
    headgearType: 'nurse_cap',
    hasStethoscope: true,
    focusRole: 'Pengendali gejala holistik (ESAS-r: Renal), advokat pasien, edukator teach-back, dan koordinator tim.',
    sampleQuote: '“Fokus kami adalah kenyamanan, martabat, dan kualitas hidup pasien melalui asuhan SDKI–SLKI–SIKI.”',
    nursingSynergy: 'Menjadi poros koordinasi antara pasien, keluarga, dokter Sp.PD, ahli gizi, apoteker, dan rohaniawan.'
  },
  HD_NURSE: {
    id: 'HD_NURSE',
    shortName: 'Perawat Dialisis',
    fullName: 'Ns. Bima, S.Kep (Perawat Unit HD)',
    unit: 'Unit Hemodialisis',
    code: 'HD',
    hatColor: '#ffffff',
    hatAccent: '#0284c7',
    headColor: '#fde047',
    torsoColor: '#0284c7',
    torsoTextColor: '#ffffff',
    armColor: '#0284c7',
    legColor: '#1e3a8a',
    headgearType: 'hd_visor',
    hasStethoscope: true,
    focusRole: 'Pemantauan ultrafiltrasi, penimbangan berat badan intradialitik, dan proteksi akses AV shunt (thrill & bruit).',
    sampleQuote: '“Pastikan getaran thrill fistula selalu teraba dan hindari pengukuran tensi pada lengan akses!”',
    nursingSynergy: 'Berkolaborasi erat dengan Perawat Paliatif untuk menjaga keamanan sesi dialisis dan edukasi cairan harian.'
  },
  DOCTOR: {
    id: 'DOCTOR',
    shortName: 'Dokter Sp.PD-KGH',
    fullName: 'dr. Hendra, Sp.PD-KGH',
    unit: 'Konsultan Ginjal & Hipertensi',
    code: 'dr',
    hatColor: '#0f4c81',
    headColor: '#fde047',
    torsoColor: '#f8fafc',
    torsoTextColor: '#0f4c81',
    armColor: '#f8fafc',
    legColor: '#1e293b',
    headgearType: 'doctor_mirror',
    hasStethoscope: true,
    focusRole: 'Penegakan stadium KDOQI, interpretasi AGD/USG/lab, peresepan terapi medis, dan diskusi Advance Care Planning.',
    sampleQuote: '“Mari sinkronkan hasil lab kalium, LFG, dan evaluasi gejala dari tim keperawatan.”',
    nursingSynergy: 'Menerima laporan tanda bahaya klinis dari perawat (hiperkalemia, hilangnya thrill, sesak ortopnea) untuk intervensi cepat.'
  },
  DIETITIAN: {
    id: 'DIETITIAN',
    shortName: 'Ahli Gizi Klinis',
    fullName: 'Sari, S.Gz, RD (Ahli Gizi)',
    unit: 'Instalasi Gizi Nefrologi',
    code: 'Gz',
    hatColor: '#10b981',
    headColor: '#fde047',
    torsoColor: '#059669',
    torsoTextColor: '#ffffff',
    armColor: '#059669',
    legColor: '#064e3b',
    headgearType: 'diet_cap',
    focusRole: 'Penyusunan diet rendah kalium, fosfat, natrium 4–6 g/hari, protein nilai biologis tinggi, dan kalori adekuat.',
    sampleQuote: '“Kita cegah malnutrisi dan hiperkalemia dengan menu rendah kalium serta takaran cairan harian tepat.”',
    nursingSynergy: 'Bekerja sama dengan perawat dalam konseling diet berulang (mengatasi rendahnya kepatuhan diet 24%).'
  },
  PHARMACIST: {
    id: 'PHARMACIST',
    shortName: 'Apoteker Klinis',
    fullName: 'Apt. Rini, S.Farm (Farmasi Klinis)',
    unit: 'Farmasi Nefrologi',
    code: 'Apt',
    hatColor: '#7c3aed',
    headColor: '#fde047',
    torsoColor: '#6d28d9',
    torsoTextColor: '#ffffff',
    armColor: '#6d28d9',
    legColor: '#312e81',
    headgearType: 'pharm_cap',
    focusRole: 'Penyesuaian dosis obat pada klirens renal menurun, pencegahan nefrotoksin (OAINS/Mg), dan keamanan opioid paliatif.',
    sampleQuote: '“Hindari OAINS, morfin, dan antasida magnesium; pastikan kalsium karbonat diminum bersama makanan.”',
    nursingSynergy: 'Bersama perawat memantau efek samping Epogen (hipertensi/bekuan akses) dan toksisitas obat pada lansia.'
  },
  CHAPLAIN: {
    id: 'CHAPLAIN',
    shortName: 'Rohaniawan',
    fullName: 'Ust. Salman (Pembimbing Rohani)',
    unit: 'Bimbingan Rohani & Psikospiritual',
    code: 'Rh',
    hatColor: '#f59e0b',
    headColor: '#fde047',
    torsoColor: '#b45309',
    torsoTextColor: '#ffffff',
    armColor: '#b45309',
    legColor: '#451a03',
    headgearType: 'kufi',
    focusRole: 'Pendampingan ibadah, penguatan harapan, penerimaan makna sakit, dan dukungan dukacita keluarga.',
    sampleQuote: '“Ketenangan batin, doa, dan keikhlasan membantu pasien menghadapi terapi jangka panjang dengan tabah.”',
    nursingSynergy: 'Kolaborasi langsung atas rujukan perawat pada diagnosis SDKI D.0082 (Kesiapan Peningkatan Kesejahteraan Spiritual).'
  }
};

export const WARD_ROSTER: RoleId[] = [
  'NURSE',
  'PATIENT',
  'HD_NURSE',
  'DOCTOR',
  'DIETITIAN',
  'PHARMACIST',
  'CHAPLAIN'
];
