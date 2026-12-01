/* ==========================================================================
   NARA Creative - Interactive Project Brief Form (Bilingual ID / EN)
   - Default bahasa Indonesia (ID), dengan pemilih bahasa Inggris (EN)
   - Menu kapabilitas kiri ("Apa yang Bisa Kami Kerjakan") sinkron dua arah
   - 5 pilar layanan dengan accordion output spesifik & Building Website
   - Ringkasan brief real-time, template cepat, auto-save (localStorage)
   - Sukses HANYA ditampilkan jika backend Apps Script mengonfirmasi
   ========================================================================== */

const CONFIG = {
  // Tempel URL Web App Apps Script (berakhiran /exec) di sini.
  // Tidak ada kredensial di frontend; URL ini hanya endpoint publik.
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyetbe74pEfZTwRMVIdg_MGMyWkyCOaj4hk9ZjAqck_rDYa3iLl20xxHjWAp44f7N4fQg/exec',
  WHATSAPP: '62881024723048',
  EMAIL: 'naracreativestudio.id@gmail.com',
  STORAGE_KEY: 'nara_brief_v7',
  LANG_KEY: 'nara_lang_v2',
  TIMEOUT_MS: 20000
};

const TOTAL_INPUT_STEPS = 3;

const I18N = {
  id: {
    pageTitle: 'Brief Proyek | NARA Creative',
    skipLink: 'Lewati ke form',
    brandAria: 'NARA Creative, kembali ke portfolio',
    navAria: 'Navigasi utama',
    langAria: 'Pilih bahasa',
    portfolioLink: 'Lihat Portfolio',
    introTitle: 'Ceritakan proyek Anda. <em>Kami susun eksekusinya.</em>',
    introSub: 'Klik layanan kami di bawah untuk melihat cakupan kerja dan masukkan langsung ke brief Anda.',
    capMenuLabel: 'Apa yang Bisa Kami Kerjakan',
    pickedBadge: 'Terpilih',
    pickAdd: '+ Masukkan ke Brief',
    pickAdded: '✓ Terpilih di Brief',
    cap1Title: 'Editing Video & Motion',
    cap1Desc: 'Video komersial, Reels & TikTok, AI UGC video, motion graphics, hingga post-production.',
    cap1ExpandAria: 'Lihat detail output Editing Video dan Motion',
    cap2Title: 'Desain Grafis & Branding',
    cap2Desc: 'Desain grafis promosi, feed media sosial, logo, brand identity, panduan brand, dan kemasan.',
    cap2ExpandAria: 'Lihat detail output Desain Grafis dan Branding',
    cap3Title: 'Building Website',
    cap3MenuDesc: 'Pembuatan website portfolio, website perusahaan (company profile), landing page, katalog online, hingga siap publish dengan domain sendiri.',
    cap3CardDesc: 'Website portfolio, website perusahaan (company profile), landing page, katalog online, hingga siap publish.',
    cap3ExpandAria: 'Lihat detail output Building Website',
    cap4Title: 'Foto Produk & AI Visual',
    cap4Desc: 'Foto produk HD, lifestyle, AI product photography, dan aset visual kampanye.',
    cap4ExpandAria: 'Lihat detail output Foto Produk dan AI Visual',
    cap5Title: 'Konten & Digital Marketing',
    cap5Desc: 'Strategi konten bulanan, social media management, copywriting, serta Meta & TikTok Ads.',
    cap5ExpandAria: 'Lihat detail output Konten dan Digital Marketing',
    mobileJump: 'Mulai Isi Brief',
    dossierAria: 'Ringkasan brief langsung',
    dossierTag: 'Ringkasan Brief',
    dossierBrand: 'Brand',
    dossierServices: 'Layanan',
    dossierBudget: 'Anggaran',
    dossierTimeline: 'Mulai',
    dossierReview: 'REKAP',
    dossierSent: 'TERKIRIM',
    notFilled: 'Belum diisi',
    notSelected: 'Belum dipilih',
    contactTitle: 'Diskusi langsung dengan tim NARA',
    formAria: 'Form brief proyek',
    stepperAria: 'Tahapan pengisian brief',
    step1Nav: 'Layanan',
    step2Nav: 'Rencana',
    step3Nav: 'Kontak',
    step4Nav: 'Rekap',
    step1Title: 'Apa yang bisa kami bantu wujudkan?',
    step1Sub: 'Pilih satu atau beberapa layanan di bawah, lalu centang detail output spesifik bila diperlukan.',
    servicesLabel: 'Pilih Layanan & Detail Output',
    capWhat: 'Output spesifik (opsional):',
    deliv1: 'Editing Video Reels & TikTok',
    deliv2: 'Video Komersial & Campaign',
    deliv3: 'AI UGC Videos',
    deliv4: 'Motion Graphics & Bumper',
    deliv5: 'Color Grading & Post-Production',
    deliv6: 'Desain Grafis & Feed Sosmed',
    deliv7: 'Logo & Brand Identity',
    deliv8: 'Brand Guidelines',
    deliv9: 'Desain Kemasan & Katalog',
    deliv10: 'Brand Strategy & Storytelling',
    deliv11: 'Website Portfolio',
    deliv12: 'Website Perusahaan (Company Profile)',
    deliv13: 'Landing Page Produk / Promo',
    deliv14: 'Website Katalog / UMKM',
    deliv15: 'Setup Domain & Publish Online',
    deliv16: 'Foto Produk & Lifestyle',
    deliv17: 'AI Product Photography',
    deliv18: 'Visual Katalog E-Commerce',
    deliv19: 'Generative Visuals & Aset Kampanye',
    deliv20: 'Social Media Management',
    deliv21: 'Content Strategy & Calendar',
    deliv22: 'Meta & TikTok Ads',
    deliv23: 'Performance Marketing & Funnel',
    summaryLabel: 'Ceritakan singkat proyeknya',
    promptsAria: 'Template cepat untuk membantu mengisi ringkasan',
    prompt1Label: 'Buat website portfolio / perusahaan',
    prompt1Text: 'Kami ingin membuat website portfolio / website perusahaan yang rapi di mobile dan desktop hingga siap publish dengan domain sendiri.',
    prompt2Label: 'Editing video & Reels',
    prompt2Text: 'Kami membutuhkan jasa editing video Reels/TikTok atau video komersial yang menarik perhatian audiens untuk kampanye brand kami.',
    prompt3Label: 'Desain grafis & branding',
    prompt3Text: 'Kami membutuhkan desain grafis promosi dan perapihan identitas visual (logo, panduan warna, dan gaya konten) agar brand lebih konsisten.',
    prompt4Label: 'Foto produk & iklan',
    prompt4Text: 'Kami akan meluncurkan produk baru dan membutuhkan foto produk serta materi iklan untuk media sosial.',
    summaryPlaceholder: 'Ceritakan target, produk, atau jenis website/konten yang ingin dibuat.',
    step2Title: 'Rencana proyek Anda',
    step2Sub: 'Informasi singkat soal brand, anggaran, dan jadwal mulai.',
    brandLabel: 'Nama brand / bisnis',
    brandPlaceholder: 'Nama brand atau perusahaan Anda',
    brandLinkLabel: 'Instagram / website',
    optionalTag: 'opsional',
    brandLinkPlaceholder: '@brand atau https://...',
    budgetLabel: 'Perkiraan anggaran',
    budget1Title: '< Rp5 juta',
    budget1Sub: 'Kebutuhan satuan / cepat',
    budget2Title: 'Rp5 - 15 juta',
    budget2Sub: 'Paket konten / website landing',
    budget3Title: 'Rp15 - 50 juta',
    budget3Sub: 'Kampanye / website perusahaan / branding',
    budget4Title: '> Rp50 juta',
    budget4Sub: 'Produksi skala besar / retainer',
    budget5Title: 'Belum tahu, ingin konsultasi',
    budget5Sub: 'Kami bantu rekomendasikan ruang lingkup yang pas',
    timelineLabel: 'Kapan ingin mulai?',
    timeline1: 'Secepatnya (< 2 minggu)',
    timeline2: 'Dalam 1 bulan',
    timeline3: '1-3 bulan lagi',
    timeline4: 'Fleksibel',
    step3Title: 'Bagaimana kami menghubungi Anda?',
    step3Sub: 'Data hanya dipakai untuk menindaklanjuti brief ini.',
    fullNameLabel: 'Nama lengkap',
    fullNamePlaceholder: 'Nama Anda',
    whatsappLabel: 'Nomor WhatsApp',
    whatsappPlaceholder: '08xx atau +62...',
    emailLabel: 'Email',
    emailPlaceholder: 'nama@email.com',
    step4Title: 'Rekap brief Anda',
    step4Sub: 'Periksa sekali lagi sebelum dikirim ke tim NARA Creative.',
    formNote: 'Dengan mengirim, Anda setuju dihubungi tim NARA terkait brief ini. Setiap brief dicatat sebagai baris baru di sistem kami.',
    btnBack: 'Kembali',
    nextLabels: {
      1: 'Lanjut ke Rencana',
      2: 'Lanjut ke Kontak',
      3: 'Lihat Rekap Brief'
    },
    nextFallback: 'Lanjut',
    btnSubmit: 'Kirim Brief Sekarang',
    btnSubmitting: 'Mengirim...',
    successEyebrow: 'Brief diterima',
    successGreeting: 'Terima kasih,',
    successSub: 'Brief Anda sudah tersimpan. Tim NARA akan meninjau ruang lingkup proyek dan menghubungi Anda dalam 1x24 jam kerja.',
    successIdLabel: 'ID Brief',
    successWaBtn: 'Konfirmasi via WhatsApp',
    successPortfolioBtn: 'Kembali ke Portfolio',
    btnNewBrief: 'Isi brief baru',
    estEmpty: 'Estimasi alur kerja akan menyesuaikan pilihan layanan Anda.',
    estWebBrand: 'Proyek website atau branding umumnya membutuhkan 5-10 hari kerja sesuai cakupan.',
    estLongProd: 'Paket video komersial atau multi-layanan umumnya membutuhkan 5-10 hari kerja.',
    estFast: 'Editing video singkat, desain satuan, dan foto produk umumnya 24-48 jam setelah materi siap.',
    errServices: 'Pilih minimal satu layanan.',
    errSummaryShort: 'Ceritakan sedikit lebih detail (minimal 15 karakter).',
    errSummaryEmpty: 'Ceritakan singkat kebutuhan proyek Anda.',
    errBrand: 'Isi nama brand atau bisnis Anda.',
    errBudget: 'Pilih perkiraan anggaran.',
    errTimeline: 'Pilih waktu mulai proyek.',
    errFullName: 'Isi nama lengkap Anda.',
    errWaEmpty: 'Isi nomor WhatsApp aktif.',
    errWaFormat: 'Format nomor belum sesuai. Contoh: 0812xxxxxxx atau +62812xxxxxxx.',
    errEmailEmpty: 'Isi alamat email Anda.',
    errEmailFormat: 'Format email belum sesuai. Contoh: nama@email.com.',
    revServices: 'Layanan',
    revDeliverables: 'Output Spesifik',
    revSummary: 'Ringkasan',
    revBrand: 'Brand',
    revBudget: 'Anggaran',
    revTimeline: 'Mulai',
    revName: 'Nama',
    revWa: 'WhatsApp',
    revEmail: 'Email',
    revEdit: 'Ubah',
    waIntro: 'Halo NARA Creative, saya ingin mengirim brief proyek:',
    waBriefId: 'ID Brief',
    waName: 'Nama',
    waBrand: 'Brand',
    waServices: 'Layanan',
    waDeliverables: 'Output Spesifik',
    waBudget: 'Anggaran',
    waTimeline: 'Mulai',
    waSummary: 'Ringkasan',
    mailSubjectPrefix: 'Brief Proyek - ',
    errFallbackLead: 'Jawaban Anda tetap tersimpan. Coba kirim ulang, atau kirim rekap ini langsung lewat ',
    errFallbackOr: ' atau ',
    errFallbackEmail: 'email',
    errNotConfigured: 'Pengiriman online belum aktif (endpoint Google Sheets belum dikonfigurasi).',
    errTimeout: 'Koneksi terlalu lama. Brief belum terkirim.',
    errGeneric: 'Pengiriman brief sementara terkendala.',
    formatServiceCount: (svc, deliv) => {
      const suffix = deliv ? ` (${deliv} output)` : '';
      return `${svc} layanan${suffix}`;
    },
    formatOutputBadge: (n) => `${n} output`
  },
  en: {
    pageTitle: 'Project Brief | NARA Creative',
    skipLink: 'Skip to form',
    brandAria: 'NARA Creative, back to portfolio',
    navAria: 'Primary navigation',
    langAria: 'Select language',
    portfolioLink: 'View Portfolio',
    introTitle: 'Tell us about your project. <em>We\'ll shape the execution.</em>',
    introSub: 'Select a service below to review our scope of work and add it directly to your brief.',
    capMenuLabel: 'What We Can Build',
    pickedBadge: 'Selected',
    pickAdd: '+ Add to Brief',
    pickAdded: '✓ Added to Brief',
    cap1Title: 'Video Editing & Motion',
    cap1Desc: 'Commercial videos, Reels & TikTok, AI UGC videos, motion graphics, and post-production.',
    cap1ExpandAria: 'View deliverables for Video Editing and Motion',
    cap2Title: 'Graphic Design & Branding',
    cap2Desc: 'Promotional graphic design, social media feeds, logo, brand identity, brand guidelines, and packaging.',
    cap2ExpandAria: 'View deliverables for Graphic Design and Branding',
    cap3Title: 'Website Building',
    cap3MenuDesc: 'Portfolio websites, company profiles, landing pages, and online catalogs, ready to launch on your custom domain.',
    cap3CardDesc: 'Portfolio websites, company profiles, landing pages, and online catalogs, ready to launch.',
    cap3ExpandAria: 'View deliverables for Website Building',
    cap4Title: 'Product Photography & AI Visuals',
    cap4Desc: 'HD product photos, lifestyle shoots, AI product photography, and campaign visual assets.',
    cap4ExpandAria: 'View deliverables for Product Photography and AI Visuals',
    cap5Title: 'Content & Digital Marketing',
    cap5Desc: 'Monthly content strategy, social media management, copywriting, and Meta & TikTok Ads.',
    cap5ExpandAria: 'View deliverables for Content and Digital Marketing',
    mobileJump: 'Start Brief',
    dossierAria: 'Live brief summary',
    dossierTag: 'Brief Summary',
    dossierBrand: 'Brand',
    dossierServices: 'Services',
    dossierBudget: 'Budget',
    dossierTimeline: 'Start',
    dossierReview: 'REVIEW',
    dossierSent: 'SENT',
    notFilled: 'Not filled',
    notSelected: 'Not selected',
    contactTitle: 'Talk directly with the NARA team',
    formAria: 'Project brief form',
    stepperAria: 'Brief completion steps',
    step1Nav: 'Services',
    step2Nav: 'Plan',
    step3Nav: 'Contact',
    step4Nav: 'Review',
    step1Title: 'What can we help you create?',
    step1Sub: 'Select one or more services below, then check specific deliverables if needed.',
    servicesLabel: 'Select Services & Deliverables',
    capWhat: 'Specific deliverables (optional):',
    deliv1: 'Reels & TikTok Video Editing',
    deliv2: 'Commercial & Campaign Video',
    deliv3: 'AI UGC Videos',
    deliv4: 'Motion Graphics & Bumpers',
    deliv5: 'Color Grading & Post-Production',
    deliv6: 'Graphic Design & Social Feeds',
    deliv7: 'Logo & Brand Identity',
    deliv8: 'Brand Guidelines',
    deliv9: 'Packaging & Catalog Design',
    deliv10: 'Brand Strategy & Storytelling',
    deliv11: 'Portfolio Website',
    deliv12: 'Company Profile Website',
    deliv13: 'Product / Promo Landing Page',
    deliv14: 'Catalog / Small Business Website',
    deliv15: 'Domain Setup & Live Launch',
    deliv16: 'Product & Lifestyle Photography',
    deliv17: 'AI Product Photography',
    deliv18: 'E-Commerce Catalog Visuals',
    deliv19: 'Generative Visuals & Campaign Assets',
    deliv20: 'Social Media Management',
    deliv21: 'Content Strategy & Calendar',
    deliv22: 'Meta & TikTok Ads',
    deliv23: 'Performance Marketing & Funnel',
    summaryLabel: 'Tell us briefly about your project',
    promptsAria: 'Quick templates to help fill in your summary',
    prompt1Label: 'Build portfolio / company website',
    prompt1Text: 'We need a clean, responsive portfolio or company profile website that works smoothly on mobile and desktop, ready to publish with our custom domain.',
    prompt2Label: 'Video editing & Reels',
    prompt2Text: 'We need Reels/TikTok video editing or a commercial brand video designed to capture attention for our upcoming campaign.',
    prompt3Label: 'Graphic design & branding',
    prompt3Text: 'We need promotional graphic design and a cohesive visual identity (logo, color palette, and content direction) for our brand.',
    prompt4Label: 'Product photos & ads',
    prompt4Text: 'We are launching a new product and need product photography along with ad creatives for social media.',
    summaryPlaceholder: 'Share your goals, product, or the type of website/content you want to create.',
    step2Title: 'Your project plan',
    step2Sub: 'A quick overview of your brand, budget, and target start date.',
    brandLabel: 'Brand / business name',
    brandPlaceholder: 'Your brand or company name',
    brandLinkLabel: 'Instagram / website',
    optionalTag: 'optional',
    brandLinkPlaceholder: '@brand or https://...',
    budgetLabel: 'Estimated budget',
    budget1Title: '< IDR 5M',
    budget1Sub: 'Single deliverable / quick task',
    budget2Title: 'IDR 5M - 15M',
    budget2Sub: 'Content bundle / landing website',
    budget3Title: 'IDR 15M - 50M',
    budget3Sub: 'Campaign / company website / branding',
    budget4Title: '> IDR 50M',
    budget4Sub: 'Large-scale production / retainer',
    budget5Title: 'Not sure yet, let\'s consult',
    budget5Sub: 'We\'ll help recommend the right scope for your goals',
    timelineLabel: 'When would you like to start?',
    timeline1: 'As soon as possible (< 2 weeks)',
    timeline2: 'Within 1 month',
    timeline3: 'In 1-3 months',
    timeline4: 'Flexible',
    step3Title: 'How can we reach you?',
    step3Sub: 'Your details are used solely to follow up on this brief.',
    fullNameLabel: 'Full name',
    fullNamePlaceholder: 'Your name',
    whatsappLabel: 'WhatsApp number',
    whatsappPlaceholder: '+62... or international number',
    emailLabel: 'Email',
    emailPlaceholder: 'name@email.com',
    step4Title: 'Review your brief',
    step4Sub: 'Double-check your details before sending to the NARA Creative team.',
    formNote: 'By submitting, you agree to be contacted by the NARA team regarding this brief. Each submission is logged in our system.',
    btnBack: 'Back',
    nextLabels: {
      1: 'Continue to Plan',
      2: 'Continue to Contact',
      3: 'Review Brief'
    },
    nextFallback: 'Continue',
    btnSubmit: 'Submit Brief Now',
    btnSubmitting: 'Sending...',
    successEyebrow: 'Brief received',
    successGreeting: 'Thank you,',
    successSub: 'Your brief has been saved. The NARA team will review your project scope and reach out within 1 business day.',
    successIdLabel: 'Brief ID',
    successWaBtn: 'Confirm via WhatsApp',
    successPortfolioBtn: 'Back to Portfolio',
    btnNewBrief: 'Submit another brief',
    estEmpty: 'Estimated workflow timeline will adjust based on your selected services.',
    estWebBrand: 'Website or branding projects typically take 5-10 business days depending on scope.',
    estLongProd: 'Commercial video or multi-service packages typically take 5-10 business days.',
    estFast: 'Short-form video editing, standalone graphics, and product photos typically take 24-48 hours once assets are ready.',
    errServices: 'Please select at least one service.',
    errSummaryShort: 'Please share a bit more detail (at least 15 characters).',
    errSummaryEmpty: 'Please tell us briefly about your project.',
    errBrand: 'Please enter your brand or business name.',
    errBudget: 'Please select an estimated budget.',
    errTimeline: 'Please select your target start date.',
    errFullName: 'Please enter your full name.',
    errWaEmpty: 'Please enter an active WhatsApp number.',
    errWaFormat: 'Invalid phone format. Example: +62812xxxxxxx or +659123xxxx.',
    errEmailEmpty: 'Please enter your email address.',
    errEmailFormat: 'Invalid email format. Example: name@email.com.',
    revServices: 'Services',
    revDeliverables: 'Specific Deliverables',
    revSummary: 'Summary',
    revBrand: 'Brand',
    revBudget: 'Budget',
    revTimeline: 'Start',
    revName: 'Name',
    revWa: 'WhatsApp',
    revEmail: 'Email',
    revEdit: 'Edit',
    waIntro: 'Hello NARA Creative, I would like to submit a project brief:',
    waBriefId: 'Brief ID',
    waName: 'Name',
    waBrand: 'Brand',
    waServices: 'Services',
    waDeliverables: 'Specific Deliverables',
    waBudget: 'Budget',
    waTimeline: 'Start',
    waSummary: 'Summary',
    mailSubjectPrefix: 'Project Brief - ',
    errFallbackLead: 'Your answers are still saved. Please try again, or send this summary directly via ',
    errFallbackOr: ' or ',
    errFallbackEmail: 'email',
    errNotConfigured: 'Online submission is not active yet (Google Sheets endpoint not configured).',
    errTimeout: 'Connection timed out. Your brief has not been sent yet.',
    errGeneric: 'Brief submission encountered a temporary issue.',
    formatServiceCount: (svc, deliv) => {
      const svcWord = svc === 1 ? 'service' : 'services';
      const delivWord = deliv === 1 ? 'output' : 'outputs';
      const suffix = deliv ? ` (${deliv} ${delivWord})` : '';
      return `${svc} ${svcWord}${suffix}`;
    },
    formatOutputBadge: (n) => (n === 1 ? '1 output' : `${n} outputs`)
  }
};

// Map canonical values (disimpan di Google Sheets & draft) ke label tampilan EN
const VALUE_EN = {
  'Editing Video & Motion': 'Video Editing & Motion',
  'Desain Grafis & Branding': 'Graphic Design & Branding',
  'Building Website': 'Website Building',
  'Foto Produk & AI Visual': 'Product Photography & AI Visuals',
  'Konten & Digital Marketing': 'Content & Digital Marketing',
  'Editing Video Reels & TikTok': 'Reels & TikTok Video Editing',
  'Video Komersial & Campaign': 'Commercial & Campaign Video',
  'AI UGC Videos': 'AI UGC Videos',
  'Motion Graphics & Bumper': 'Motion Graphics & Bumpers',
  'Color Grading & Post-Production': 'Color Grading & Post-Production',
  'Desain Grafis & Feed Sosmed': 'Graphic Design & Social Feeds',
  'Logo & Brand Identity': 'Logo & Brand Identity',
  'Brand Guidelines': 'Brand Guidelines',
  'Desain Kemasan & Katalog': 'Packaging & Catalog Design',
  'Brand Strategy & Storytelling': 'Brand Strategy & Storytelling',
  'Website Portfolio': 'Portfolio Website',
  'Website Perusahaan (Company Profile)': 'Company Profile Website',
  'Landing Page Produk / Promo': 'Product / Promo Landing Page',
  'Website Katalog / UMKM': 'Catalog / Small Business Website',
  'Setup Domain & Publish Online': 'Domain Setup & Live Launch',
  'Foto Produk & Lifestyle': 'Product & Lifestyle Photography',
  'AI Product Photography': 'AI Product Photography',
  'Visual Katalog E-Commerce': 'E-Commerce Catalog Visuals',
  'Generative Visuals & Aset Kampanye': 'Generative Visuals & Campaign Assets',
  'Social Media Management': 'Social Media Management',
  'Content Strategy & Calendar': 'Content Strategy & Calendar',
  'Meta & TikTok Ads': 'Meta & TikTok Ads',
  'Performance Marketing & Funnel': 'Performance Marketing & Funnel',
  '< Rp5 juta': '< IDR 5M',
  'Rp5-15 juta': 'IDR 5M - 15M',
  'Rp15-50 juta': 'IDR 15M - 50M',
  '> Rp50 juta': '> IDR 50M',
  'Belum tahu / ingin konsultasi': 'Not sure yet, let\'s consult',
  'Secepatnya (< 2 minggu)': 'As soon as possible (< 2 weeks)',
  'Dalam 1 bulan': 'Within 1 month',
  '1-3 bulan lagi': 'In 1-3 months',
  'Fleksibel': 'Flexible'
};

const form = document.getElementById('briefForm');
const steps = Array.from(form.querySelectorAll('.step'));
const btnBack = document.getElementById('btnBack');
const btnNext = document.getElementById('btnNext');
const btnSubmit = document.getElementById('btnSubmit');
const statusBox = document.getElementById('formStatus');
const progressBar = document.getElementById('progressBar');
const stepperItems = Array.from(document.querySelectorAll('.stepper-item'));
const capCards = Array.from(document.querySelectorAll('.cap-card'));
const menuItems = Array.from(document.querySelectorAll('.menu-cap-item'));
const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

let currentLang = 'en';
let currentStep = 1;
let isSubmitting = false;
let lastSuccessState = null;
let lastErrorKeyOrMsg = null;

/* ---------- Helpers & i18n ---------- */

const t = () => I18N[currentLang] || I18N.en;

const displayValue = (val) => (currentLang === 'en' && VALUE_EN[val] ? VALUE_EN[val] : val);

const isConfigured = () =>
  /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(CONFIG.APPS_SCRIPT_URL.trim());

const clean = (v) => String(v == null ? '' : v).trim();

function normalizePhone(raw) {
  let p = clean(raw).replace(/[\s\-().]/g, '');
  if (p.startsWith('+')) p = p.slice(1);
  if (p.startsWith('0')) p = '62' + p.slice(1);
  else if (p.startsWith('8') && p.length >= 9 && p.length <= 13) p = '62' + p;
  return p;
}

function purgeLegacyStorage() {
  const legacyKeys = ['briefFormData', 'nara_last_brief', 'nara_brief_v5', 'nara_brief_v6', 'nara_lang'];
  try {
    legacyKeys.forEach((k) => localStorage.removeItem(k));
  } catch (_) { /* storage diblokir: abaikan */ }
}

function detectInitialLanguage() {
  try {
    const params = new URLSearchParams(location.search);
    const fromQuery = (params.get('lang') || '').toLowerCase();
    if (fromQuery === 'id' || fromQuery === 'en') return fromQuery;
    const saved = localStorage.getItem(CONFIG.LANG_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch (_) { /* abaikan */ }
  return 'en';
}

function applyLanguage(lang, persist = true) {
  currentLang = lang === 'en' ? 'en' : 'id';
  const dict = t();

  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === 'string') {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (typeof dict[key] === 'string') {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (typeof dict[key] === 'string') {
      el.placeholder = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (typeof dict[key] === 'string') {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('.prompt-btn[data-prompt-key]').forEach((btn) => {
    const textKey = `${btn.dataset.promptKey}Text`;
    if (typeof dict[textKey] === 'string') {
      btn.dataset.prompt = dict[textKey];
    }
  });

  btnNext.textContent = dict.nextLabels[currentStep] || dict.nextFallback;
  const submitLabel = btnSubmit.querySelector('.btn-label');
  if (submitLabel) {
    submitLabel.textContent = isSubmitting ? dict.btnSubmitting : dict.btnSubmit;
  }

  syncAllCapCards(false);
  updateDossier();

  if (currentStep === 4) {
    renderReview();
  }

  // Perbarui pesan error validasi yang sedang tampil agar ikut berganti bahasa
  if (RULES[currentStep]) {
    const errors = RULES[currentStep](getData());
    Object.entries(errors).forEach(([field, msg]) => {
      const errEl = document.getElementById(`err-${field}`);
      if (errEl && errEl.textContent) {
        setError(field, msg);
      }
    });
  }

  // Perbarui status error pengiriman jika sedang tampil
  if (!statusBox.hidden && lastErrorKeyOrMsg) {
    const translated = dict[lastErrorKeyOrMsg] || lastErrorKeyOrMsg;
    showError(translated, getData(), lastErrorKeyOrMsg);
  }

  // Perbarui link WA di halaman sukses jika sedang tampil
  const successView = document.getElementById('successView');
  if (successView && !successView.hidden && lastSuccessState) {
    const stepEl = document.getElementById('dossierStep');
    if (stepEl) stepEl.textContent = dict.dossierSent;
    document.getElementById('successWa').href =
      `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(buildWaText(lastSuccessState.data, lastSuccessState.briefId))}`;
  }

  if (persist) {
    try { localStorage.setItem(CONFIG.LANG_KEY, currentLang); } catch (_) {}
  }
}

function getData() {
  const fd = new FormData(form);
  return {
    services: fd.getAll('services'),
    deliverables: fd.getAll('deliverables'),
    projectSummary: clean(fd.get('projectSummary')),
    brandName: clean(fd.get('brandName')),
    brandLink: clean(fd.get('brandLink')),
    budget: clean(fd.get('budget')),
    timeline: clean(fd.get('timeline')),
    fullName: clean(fd.get('fullName')),
    whatsapp: clean(fd.get('whatsapp')),
    email: clean(fd.get('email')),
    company_site: clean(fd.get('company_site'))
  };
}

/* ---------- Capability Cards & Left Menu Bidirectional Sync ---------- */

function setCardOpen(card, open) {
  card.classList.toggle('is-open', open);
  const btn = card.querySelector('.cap-expand-btn');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function setMenuOpen(item, open) {
  item.classList.toggle('is-open', open);
  const btn = item.querySelector('.menu-cap-trigger');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function syncMenuItemUI(capId) {
  const card = form.querySelector(`.cap-card[data-cap="${capId}"]`);
  const menuItem = document.querySelector(`.menu-cap-item[data-menu-cap="${capId}"]`);
  if (!card || !menuItem) return;

  const dict = t();
  const isSelected = Boolean(card.querySelector('input[name="services"]')?.checked);
  menuItem.classList.toggle('is-selected', isSelected);

  const pickedBadge = menuItem.querySelector('.menu-cap-picked');
  if (pickedBadge) {
    pickedBadge.textContent = dict.pickedBadge;
    pickedBadge.hidden = !isSelected;
  }

  const pickBtn = menuItem.querySelector('.menu-cap-pick');
  if (pickBtn) {
    pickBtn.textContent = isSelected ? dict.pickAdded : dict.pickAdd;
    pickBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  }
}

function syncAllMenuItems() {
  menuItems.forEach((item) => {
    syncMenuItemUI(item.dataset.menuCap);
  });
}

function syncCapCardUI(card) {
  const capId = card.dataset.cap;
  const parentCb = card.querySelector('input[name="services"]');
  const childCbs = Array.from(card.querySelectorAll('input[name="deliverables"]'));
  const checkedCount = childCbs.filter((cb) => cb.checked).length;

  card.classList.toggle('is-selected', Boolean(parentCb && parentCb.checked));

  const badge = card.querySelector(`[data-count-for="${capId}"]`);
  if (badge) {
    badge.textContent = checkedCount > 0 ? t().formatOutputBadge(checkedCount) : '';
  }
  syncMenuItemUI(capId);
}

function syncAllCapCards(autoOpenSelected = false) {
  capCards.forEach((card) => {
    syncCapCardUI(card);
    const parentCb = card.querySelector('input[name="services"]');
    if (autoOpenSelected && parentCb && parentCb.checked) {
      setCardOpen(card, true);
    }
  });
}

function applyServiceSelection(card, checked) {
  const parentCb = card.querySelector('input[name="services"]');
  if (!parentCb) return;
  parentCb.checked = checked;
  if (checked) {
    setCardOpen(card, true);
  } else {
    card.querySelectorAll('input[name="deliverables"]').forEach((cb) => {
      cb.checked = false;
    });
    setCardOpen(card, false);
  }
  syncCapCardUI(card);
}

/* ---------- Live Brief Summary Strip ---------- */

function getEstimateText(d) {
  const dict = t();
  if (!d.services.length) {
    return dict.estEmpty;
  }
  const hasWebOrBrand =
    d.services.includes('Building Website') ||
    d.services.includes('Desain Grafis & Branding');
  if (hasWebOrBrand) {
    return dict.estWebBrand;
  }
  const hasLongProd =
    d.services.length > 1 ||
    d.deliverables.includes('Video Komersial & Campaign') ||
    d.deliverables.includes('Motion Graphics & Bumper');
  if (hasLongProd) {
    return dict.estLongProd;
  }
  return dict.estFast;
}

function updateDossier() {
  const d = getData();
  const dict = t();
  const successVisible = !document.getElementById('successView').hidden;

  const stepEl = document.getElementById('dossierStep');
  if (stepEl) {
    if (successVisible) {
      stepEl.textContent = dict.dossierSent;
    } else {
      stepEl.textContent = currentStep === 4 ? dict.dossierReview : `0${currentStep} / 0${TOTAL_INPUT_STEPS}`;
    }
  }

  const brandEl = document.getElementById('liveBrand');
  if (brandEl) {
    brandEl.textContent = d.brandName || dict.notFilled;
    brandEl.classList.toggle('is-placeholder', !d.brandName);
  }

  const countEl = document.getElementById('liveCount');
  if (countEl) {
    if (!d.services.length) {
      countEl.textContent = dict.notSelected;
      countEl.classList.add('is-placeholder');
    } else {
      countEl.textContent = dict.formatServiceCount(d.services.length, d.deliverables.length);
      countEl.classList.remove('is-placeholder');
    }
  }

  const budgetEl = document.getElementById('liveBudget');
  if (budgetEl) {
    budgetEl.textContent = d.budget ? displayValue(d.budget) : dict.notSelected;
    budgetEl.classList.toggle('is-placeholder', !d.budget);
  }

  const timelineEl = document.getElementById('liveTimeline');
  if (timelineEl) {
    timelineEl.textContent = d.timeline ? displayValue(d.timeline) : dict.notSelected;
    timelineEl.classList.toggle('is-placeholder', !d.timeline);
  }

  const estimateEl = document.getElementById('liveEstimate');
  if (estimateEl) {
    estimateEl.textContent = getEstimateText(d);
  }
}

/* ---------- Persistence ---------- */

function saveDraft() {
  try {
    const { company_site, ...data } = getData();
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify({ data, step: currentStep }));
  } catch (_) { /* storage penuh / diblokir: abaikan */ }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (!raw) return;
    const { data, step } = JSON.parse(raw);
    if (!data) return;

    form.querySelectorAll('input[name="services"]').forEach((el) => {
      el.checked = Array.isArray(data.services) && data.services.includes(el.value);
    });
    form.querySelectorAll('input[name="deliverables"]').forEach((el) => {
      el.checked = Array.isArray(data.deliverables) && data.deliverables.includes(el.value);
    });
    ['budget', 'timeline'].forEach((name) => {
      form.querySelectorAll(`input[name="${name}"]`).forEach((el) => {
        el.checked = el.value === data[name];
      });
    });
    ['projectSummary', 'brandName', 'brandLink', 'fullName', 'whatsapp', 'email'].forEach((name) => {
      if (form.elements[name] && typeof data[name] === 'string') {
        form.elements[name].value = data[name];
      }
    });

    syncAllCapCards(true);
    updateCounter();

    const target = Math.min(Math.max(parseInt(step, 10) || 1, 1), 4);
    for (let s = 1; s < target; s++) {
      if (!validateStep(s, false)) {
        showStep(s, false);
        return;
      }
    }
    showStep(target, false);
  } catch (_) {
    localStorage.removeItem(CONFIG.STORAGE_KEY);
  }
}

function clearDraft() {
  try { localStorage.removeItem(CONFIG.STORAGE_KEY); } catch (_) {}
}

/* ---------- Validation ---------- */

function setError(fieldName, message) {
  const err = document.getElementById(`err-${fieldName}`);
  if (err) err.textContent = message || '';
  const wrapper = err ? err.closest('.field') : null;
  if (wrapper) wrapper.classList.toggle('is-invalid', Boolean(message));
  const input = form.elements[fieldName];
  if (input && input.setAttribute && !(input instanceof RadioNodeList)) {
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

const RULES = {
  1: (d) => {
    const dict = t();
    return {
      services: d.services.length ? '' : dict.errServices,
      projectSummary: d.projectSummary.length >= 15 ? '' :
        (d.projectSummary ? dict.errSummaryShort : dict.errSummaryEmpty)
    };
  },
  2: (d) => {
    const dict = t();
    return {
      brandName: d.brandName.length >= 2 ? '' : dict.errBrand,
      budget: d.budget ? '' : dict.errBudget,
      timeline: d.timeline ? '' : dict.errTimeline
    };
  },
  3: (d) => {
    const dict = t();
    const phone = normalizePhone(d.whatsapp);
    return {
      fullName: d.fullName.length >= 2 ? '' : dict.errFullName,
      whatsapp: !d.whatsapp ? dict.errWaEmpty :
        (/^\d{9,15}$/.test(phone) ? '' : dict.errWaFormat),
      email: !d.email ? dict.errEmailEmpty :
        (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) ? '' : dict.errEmailFormat)
    };
  }
};

function validateStep(step, showErrors = true) {
  const rule = RULES[step];
  if (!rule) return true;
  const errors = rule(getData());
  let firstInvalid = null;

  Object.entries(errors).forEach(([field, msg]) => {
    if (showErrors) setError(field, msg);
    if (msg && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid && showErrors) {
    const el = form.querySelector(`[name="${firstInvalid}"]`);
    if (el) el.focus({ preventScroll: false });
  }
  return !firstInvalid;
}

/* ---------- Step Navigation ---------- */

function showStep(step, focus = true) {
  currentStep = step;
  const dict = t();
  steps.forEach((el) => {
    const active = Number(el.dataset.step) === step;
    el.hidden = !active;
    el.classList.toggle('is-active', active);
  });

  const isReview = step === 4;
  btnBack.hidden = step === 1;
  btnNext.hidden = isReview;
  btnSubmit.hidden = !isReview;
  btnNext.textContent = dict.nextLabels[step] || dict.nextFallback;

  progressBar.style.width = `${(Math.min(step, 4) / 4) * 100}%`;

  stepperItems.forEach((li) => {
    const n = Number(li.dataset.stepper);
    li.classList.toggle('is-current', n === step);
    li.classList.toggle('is-done', n < step);
  });

  if (isReview) renderReview();
  hideStatus();
  updateDossier();

  if (focus) {
    const title = steps.find((el) => Number(el.dataset.step) === step)?.querySelector('.step-title');
    if (title) {
      title.setAttribute('tabindex', '-1');
      title.focus({ preventScroll: true });
    }
    const top = document.getElementById('brief').getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
  }
  saveDraft();
}

function goNext() {
  if (!validateStep(currentStep)) return;
  showStep(currentStep + 1);
}

function goBack() {
  if (currentStep > 1) showStep(currentStep - 1);
}

function goToStep(targetStep) {
  if (targetStep === currentStep || isSubmitting) return;
  if (targetStep < currentStep) {
    showStep(targetStep);
    return;
  }
  for (let s = currentStep; s < targetStep; s++) {
    if (!validateStep(s, false)) {
      showStep(s);
      validateStep(s, true);
      return;
    }
  }
  showStep(targetStep);
}

/* ---------- Review ---------- */

function renderReview() {
  const d = getData();
  const dict = t();
  const rows = [
    [dict.revServices, d.services.map(displayValue).join(', '), 1]
  ];
  if (d.deliverables.length) {
    rows.push([dict.revDeliverables, d.deliverables.map(displayValue).join(', '), 1]);
  }
  rows.push(
    [dict.revSummary, d.projectSummary, 1],
    [dict.revBrand, d.brandName + (d.brandLink ? `\n${d.brandLink}` : ''), 2],
    [dict.revBudget, displayValue(d.budget), 2],
    [dict.revTimeline, displayValue(d.timeline), 2],
    [dict.revName, d.fullName, 3],
    [dict.revWa, d.whatsapp, 3],
    [dict.revEmail, d.email, 3]
  );

  const list = document.getElementById('reviewList');
  list.textContent = '';
  rows.forEach(([key, val, step]) => {
    const item = document.createElement('div');
    item.className = 'review-item';

    const k = document.createElement('span');
    k.className = 'review-key';
    k.textContent = key;

    const v = document.createElement('span');
    v.className = 'review-val' + (val ? '' : ' is-empty');
    v.textContent = val || '-';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'review-edit';
    btn.textContent = dict.revEdit;
    btn.setAttribute('aria-label', `${dict.revEdit} ${key}`);
    btn.addEventListener('click', () => showStep(step));

    item.append(k, v, btn);
    list.appendChild(item);
  });
}

/* ---------- Status ---------- */

function hideStatus() {
  lastErrorKeyOrMsg = null;
  statusBox.hidden = true;
  statusBox.className = 'status';
  statusBox.textContent = '';
}

function buildWaText(d, briefId) {
  const dict = t();
  return [
    dict.waIntro,
    '',
    briefId ? `${dict.waBriefId}: ${briefId}` : null,
    `${dict.waName}: ${d.fullName}`,
    `${dict.waBrand}: ${d.brandName}${d.brandLink ? ` (${d.brandLink})` : ''}`,
    `${dict.waServices}: ${d.services.map(displayValue).join(', ')}`,
    d.deliverables.length ? `${dict.waDeliverables}: ${d.deliverables.map(displayValue).join(', ')}` : null,
    `${dict.waBudget}: ${displayValue(d.budget)}`,
    `${dict.waTimeline}: ${displayValue(d.timeline)}`,
    `${dict.waSummary}: ${d.projectSummary}`
  ].filter((l) => l !== null).join('\n');
}

function showError(message, d, errorKey = null) {
  const dict = t();
  lastErrorKeyOrMsg = errorKey || message;
  statusBox.hidden = false;
  statusBox.className = 'status is-error';
  statusBox.textContent = '';

  const p1 = document.createElement('p');
  p1.textContent = message;

  const p2 = document.createElement('p');
  p2.append(dict.errFallbackLead);
  const wa = document.createElement('a');
  wa.href = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(buildWaText(d))}`;
  wa.target = '_blank';
  wa.rel = 'noopener noreferrer';
  wa.textContent = 'WhatsApp';
  p2.append(wa, dict.errFallbackOr);
  const mail = document.createElement('a');
  mail.href = `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent(dict.mailSubjectPrefix + d.brandName)}&body=${encodeURIComponent(buildWaText(d))}`;
  mail.textContent = dict.errFallbackEmail;
  p2.append(mail, '.');

  statusBox.append(p1, p2);
  statusBox.focus?.();
}

/* ---------- Submit ---------- */

function makeBriefId() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `NARA-${ymd}-${rand}`;
}

function setLoading(on) {
  const dict = t();
  isSubmitting = on;
  btnSubmit.disabled = on;
  btnBack.disabled = on;
  btnSubmit.classList.toggle('is-loading', on);
  btnSubmit.querySelector('.btn-label').textContent = on ? dict.btnSubmitting : dict.btnSubmit;
}

async function handleSubmit(e) {
  e.preventDefault();
  if (isSubmitting) return;

  for (let s = 1; s <= TOTAL_INPUT_STEPS; s++) {
    if (!validateStep(s, false)) {
      showStep(s);
      validateStep(s);
      return;
    }
  }

  const d = getData();
  const dict = t();

  if (d.company_site) return;

  if (!isConfigured()) {
    showError(dict.errNotConfigured, d, 'errNotConfigured');
    return;
  }

  const briefId = makeBriefId();
  const payload = {
    briefId,
    timestamp: new Date().toISOString(),
    services: d.services.join(', '),
    deliverables: d.deliverables.join(', '),
    projectSummary: d.projectSummary,
    brandName: d.brandName,
    brandLink: d.brandLink,
    budget: d.budget,
    timeline: d.timeline,
    fullName: d.fullName,
    whatsapp: normalizePhone(d.whatsapp),
    email: d.email,
    source: location.hostname || 'local',
    language: currentLang,
    company_site: d.company_site,
    // Alias untuk kompatibilitas dengan versi Apps Script yang sudah terpasang
    status: 'Baru',
    serviceCategory: d.services.join(', '),
    serviceSubcategories: d.deliverables.join(', '),
    projectGoal: d.projectSummary,
    websiteSocial: d.brandLink,
    projectStart: d.timeline,
    contactConsent: true
  };

  setLoading(true);
  hideStatus();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONFIG.TIMEOUT_MS);

  try {
    const res = await fetch(CONFIG.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal
    });

    let result = null;
    try { result = await res.json(); } catch (_) { /* bukan JSON */ }

    if (!res.ok || !result || result.success !== true) {
      throw new Error((result && result.message) ? result.message : 'SERVER_UNAVAILABLE');
    }

    clearDraft();
    showSuccess(d, result.briefId || briefId);
  } catch (err) {
    const activeDict = t();
    let msg;
    let key = null;
    if (err.name === 'AbortError') {
      key = 'errTimeout';
      msg = activeDict.errTimeout;
    } else if (
      currentLang === 'id' &&
      err.message &&
      err.message !== 'SERVER_UNAVAILABLE' &&
      !/failed to fetch|networkerror|load failed/i.test(err.message)
    ) {
      msg = err.message;
    } else {
      key = 'errGeneric';
      msg = activeDict.errGeneric;
    }
    showError(msg, d, key);
  } finally {
    clearTimeout(timer);
    setLoading(false);
  }
}

function showSuccess(d, briefId) {
  const dict = t();
  lastSuccessState = { data: d, briefId };
  form.hidden = true;
  document.getElementById('progress').hidden = true;

  document.getElementById('successName').textContent = d.fullName.split(' ')[0] || d.fullName;
  document.getElementById('successId').textContent = briefId;
  document.getElementById('successWa').href =
    `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(buildWaText(d, briefId))}`;

  stepperItems.forEach((li) => {
    li.classList.remove('is-current');
    li.classList.add('is-done');
  });
  const stepEl = document.getElementById('dossierStep');
  if (stepEl) stepEl.textContent = dict.dossierSent;

  const view = document.getElementById('successView');
  view.hidden = false;
  view.focus({ preventScroll: true });
  const top = document.getElementById('brief').getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
}

function resetForNewBrief() {
  lastSuccessState = null;
  form.reset();
  ['services', 'projectSummary', 'brandName', 'budget', 'timeline', 'fullName', 'whatsapp', 'email']
    .forEach((f) => setError(f, ''));
  capCards.forEach((card) => {
    setCardOpen(card, false);
    syncCapCardUI(card);
  });
  menuItems.forEach((item) => setMenuOpen(item, false));
  updateCounter();
  document.getElementById('successView').hidden = true;
  document.getElementById('progress').hidden = false;
  form.hidden = false;
  clearDraft();
  showStep(1);
}

/* ---------- Misc ---------- */

function updateCounter() {
  const ta = form.elements.projectSummary;
  document.getElementById('summaryCount').textContent = ta.value.length;
}

/* ---------- Events ---------- */

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang = btn.dataset.lang;
    if (nextLang && nextLang !== currentLang) {
      applyLanguage(nextLang, true);
    }
  });
});

btnNext.addEventListener('click', goNext);
btnBack.addEventListener('click', goBack);
form.addEventListener('submit', handleSubmit);
document.getElementById('btnNewBrief').addEventListener('click', resetForNewBrief);

// Interactive Stepper click
document.querySelectorAll('.stepper-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = Number(btn.dataset.goto);
    if (target) goToStep(target);
  });
});

// Left Menu Accordion Toggle (single-open untuk menjaga tinggi panel ringkas)
menuItems.forEach((item) => {
  const trigger = item.querySelector('.menu-cap-trigger');
  if (trigger) {
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      menuItems.forEach((other) => {
        setMenuOpen(other, other === item ? willOpen : false);
      });
    });
  }

  const pickBtn = item.querySelector('.menu-cap-pick');
  if (pickBtn) {
    pickBtn.addEventListener('click', () => {
      const capId = pickBtn.dataset.pickCap;
      const card = form.querySelector(`.cap-card[data-cap="${capId}"]`);
      if (!card) return;
      const parentCb = card.querySelector('input[name="services"]');
      const nextState = !(parentCb && parentCb.checked);
      applyServiceSelection(card, nextState);

      const errors = RULES[1](getData());
      if (!errors.services) setError('services', '');

      if (currentStep !== 1) {
        showStep(1, false);
      }
      if (nextState && window.innerWidth <= 960) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      updateDossier();
      saveDraft();
    });
  }
});

// Right Capability Card Accordion Toggle
capCards.forEach((card) => {
  const expandBtn = card.querySelector('.cap-expand-btn');
  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      setCardOpen(card, !card.classList.contains('is-open'));
    });
  }
});

// Right Form Checkboxes / Radios Sync
form.addEventListener('change', (e) => {
  const target = e.target;
  const name = target.name;

  if (name === 'services') {
    const card = target.closest('.cap-card');
    if (card) {
      applyServiceSelection(card, target.checked);
    }
    const errors = RULES[1](getData());
    if (!errors.services) setError('services', '');
  }

  if (name === 'deliverables') {
    const card = target.closest('.cap-card');
    if (card) {
      if (target.checked) {
        const parentCb = card.querySelector('input[name="services"]');
        if (parentCb && !parentCb.checked) {
          parentCb.checked = true;
        }
        setCardOpen(card, true);
      }
      syncCapCardUI(card);
      const errors = RULES[1](getData());
      if (!errors.services) setError('services', '');
    }
  }

  if (['budget', 'timeline'].includes(name)) {
    const errors = RULES[currentStep] ? RULES[currentStep](getData()) : {};
    if (!errors[name]) setError(name, '');
  }

  updateDossier();
  saveDraft();
});

// Quick Prompt helpers
document.querySelectorAll('.prompt-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const promptText = btn.dataset.prompt || '';
    const ta = form.elements.projectSummary;
    ta.value = promptText;
    updateCounter();
    const errors = RULES[1](getData());
    if (!errors.projectSummary) setError('projectSummary', '');
    ta.focus();
    ta.setSelectionRange(promptText.length, promptText.length);
    updateDossier();
    saveDraft();
  });
});

// Enter di input teks = lanjut (bukan submit prematur). Textarea tetap baris baru.
form.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.isComposing) return;
  const tEl = e.target;
  if (tEl.tagName === 'TEXTAREA' || tEl.tagName === 'BUTTON') return;
  if (currentStep < 4) {
    e.preventDefault();
    goNext();
  }
});

// Live update on typing (brandName, projectSummary, etc.)
form.addEventListener('input', (e) => {
  const name = e.target.name;
  if (name === 'projectSummary') updateCounter();
  if (name && document.getElementById(`err-${name}`)?.textContent) {
    const errors = RULES[currentStep] ? RULES[currentStep](getData()) : {};
    if (!errors[name]) setError(name, '');
  }
  updateDossier();
  saveDraft();
});

document.getElementById('year').textContent = new Date().getFullYear();
statusBox.setAttribute('tabindex', '-1');

purgeLegacyStorage();
applyLanguage(detectInitialLanguage(), false);
loadDraft();
if (currentStep === 1) {
  syncAllCapCards(false);
  syncAllMenuItems();
  showStep(1, false);
} else {
  syncAllMenuItems();
}
updateDossier();
