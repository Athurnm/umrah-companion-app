import type { DuaCard, FiqhRuling } from '../types';

export const RUKUN_UMRAH: string[] = [
  '1. Niat / Ihram from Miqat',
  '2. Tawaf (7 counter-clockwise circuits, Ka\'bah on left, in wudhu, awrah covered)',
  '3. Sa\'i (7 legs, Safa -> Marwah)',
  '4. Tahallul (cutting hair to exit Ihram)',
  '5. Tertib (strict sequence)'
];

export const WAJIB_UMRAH_SUMMARY =
  'Enter Ihram from Miqat (Dzul Hulaifah on Dec 23; Ji\'ronah on Dec 26) and avoid larangan ihram: stitched clothes/head covering for men, perfume/scented soap, trimming nails/hair, hunting, marital intimacy, and arguing.';

export const FIQH_RULINGS: FiqhRuling[] = [
  {
    id: 'ruling-musafir',
    title: 'Musafir Status (Jama\' & Qashar Confirmed)',
    days: [1, 2, 3, 4, 5, 6, 7, 8],
    summary:
      'Madinah = 2 full days (Dec 21-22); Makkah = 3 full days (Dec 24-26), excluding arrival/departure days. Neither reaches the 4-full-day muqim threshold in Mazhab Syafi\'i.',
    practicalFix:
      'Apply Jama\'/Qashar when praying individually. Pray in full when following the Haram or Nabawi imam.',
    geminiPrompt:
      'Explain the Mazhab Syafi\'i rules for Musafir Jama\' and Qashar when staying 2 full days in Madinah and 3 full days in Makkah, including praying behind a muqim imam at Masjidil Haram and Masjid an-Nabawi. Include references from classical Syafi\'i texts in Indonesian or English.'
  },
  {
    id: 'ruling-tawaf-wudhu',
    title: 'Tawaf Wudhu with Wife (Dara)',
    days: [4, 7],
    summary:
      'Direct skin-to-skin contact between husband and wife breaks wudhu in the relied-upon Mazhab Syafi\'i view (QS An-Nisa\': 43).',
    practicalFix:
      'Hold Dara\'s sleeve, abaya fabric, or sling strap during crowded circuits so skin does not touch.',
    geminiPrompt:
      'According to Mazhab Syafi\'i fiqh, explain the ruling on skin-to-skin contact between husband and wife during Tawaf, what breaks wudhu, and practical preventative solutions in Masjidil Haram crowds.'
  },
  {
    id: 'ruling-sai-wudhu',
    title: 'Sa\'i & Wudhu Status',
    days: [4, 7],
    summary:
      'Wudhu is sunnah (not a condition of validity) during Sa\'i between Safa and Marwa.',
    practicalFix:
      'If wudhu breaks mid-Sa\'i, finish Sa\'i cleanly before renewing wudhu for prayer.',
    geminiPrompt:
      'In Mazhab Syafi\'i, explain the ruling on losing wudhu during Sa\'i between Safa and Marwa, including scholarly basis and recommended adab.'
  },
  {
    id: 'ruling-jironah-lunch',
    title: 'Ji\'ronah Miqat & Hotel Lunch (Sat Dec 26)',
    days: [7],
    summary:
      'Once niat Umrah is spoken at Ji\'ronah, Ihram prohibitions apply straight through 13:00-14:00 hotel lunch until Tahallul after 14:30 Umrah.',
    practicalFix:
      'Avoid scented soap, cologne, and perfumed wipes during lunch and hotel transit.',
    geminiPrompt:
      'List all larangan ihram in Mazhab Syafi\'i when staying at a hotel after entering Ihram from Miqat Ji\'ronah before starting Tawaf, especially around eating, washing hands, and resting.'
  },
  {
    id: 'ruling-tahallul',
    title: 'Tahallul Minimum vs Sunnah Halq',
    days: [4, 7],
    summary:
      'Minimum 3 strands of hair suffices for validity; full shave (halq) carries greater reward for men (Bukhari 1727, Muslim 1301).',
    practicalFix:
      'For 1st Umrah consider partial trim if doing 2nd Umrah, or halq if keeping 2nd Umrah optional.',
    geminiPrompt:
      'Explain Mazhab Syafi\'i rules for Tahallul in Umrah, comparing taqshir (minimum 3 strands) vs halq (full shave) when a pilgrim plans a second Umrah a few days later.'
  },
  {
    id: 'ruling-tawaf-wada',
    title: 'Tawaf Wada Departure Discipline (Sun Dec 27)',
    days: [8],
    summary:
      'Tawaf Wada is performed right before departing Makkah on Dec 27.',
    practicalFix:
      'Keep post-Tawaf activities brief: hotel breakfast and luggage pickup directly to the airport bus.',
    geminiPrompt:
      'According to Mazhab Syafi\'i, what is the ruling on Tawaf Wada for Umrah, and how much time or activity (breakfast, checking out, luggage pickup) is permissible between Tawaf Wada and leaving Makkah?'
  }
];

export const DUA_CARDS: DuaCard[] = [
  {
    id: 'dua-niat-umrah',
    moment: 'Niat Umrah (at Miqat)',
    days: [4, 7],
    arabic: 'نَوَيْتُ الْعُمْرَةَ وَأَحْرَمْتُ بِهَا لِلَّهِ تَعَالَى لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
    latin: 'Nawaitul-\'umrata wa ahramtu biha lillahi ta\'ala. Labbaikallahumma \'umratan.',
    basis: 'Sunnah niat phrasing at Miqat (Bir Ali on Dec 23; Ji\'ronah on Dec 26).',
    geminiPrompt:
      'Provide authentic alternative phrasings for Niat Umrah at Miqat according to Mazhab Syafi\'i, including conditional niat (isytirat) if needed. Format each with Arabic (full harakat), Latin transliteration, Indonesian/English translation, and fiqh source.'
  },
  {
    id: 'dua-talbiyah',
    moment: 'Talbiyah (Miqat -> Tawaf)',
    days: [4, 7],
    arabic:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْك، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْك، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْك، لاَ شَرِيكَ لَك',
    latin:
      'Labbaikallahumma labbaik, labbaika la syarika laka labbaik, innal-hamda wan-ni\'mata laka wal-mulk, la syarika lak.',
    basis: 'Sahih Bukhari 1549 / Muslim 1184. Stop Talbiyah upon starting Tawaf.',
    geminiPrompt:
      'Give authentic sunnah variations or accompanying shalawat and du\'a recited after Talbiyah in Mazhab Syafi\'i from Miqat until reaching Masjidil Haram. Include Arabic with harakat, Latin, translation, and hadith grading.'
  },
  {
    id: 'dua-entering-mosque',
    moment: 'Entering Masjid (Nabawi & Haram)',
    days: [2, 3, 4, 5, 6, 7, 8],
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِك',
    latin: 'Allahummaf-tah li abwaba rahmatik.',
    basis: 'Sahih Muslim 713. Enter with right foot first.',
    geminiPrompt:
      'Provide authentic sunnah variants for the du\'a when entering and exiting a mosque (including Masjidil Haram and Masjid an-Nabawi), with Arabic (full harakat), Latin transliteration, translation, and hadith references.'
  },
  {
    id: 'dua-madinah-salam',
    moment: 'Madinah Salam (Raudhah & Makam)',
    days: [2, 3],
    arabic: 'السَّلاَمُ عَلَيْكَ يَا رَسُولَ اللَّهِ',
    latin: 'As-salamu \'alaika ya Rasulallah (step slightly right for Abu Bakr, then Umar).',
    basis: 'Speak softly out of reverence (QS 49:2).',
    geminiPrompt:
      'Provide the recommended Mazhab Syafi\'i Salam greetings for Rasulullah SAW, Abu Bakr As-Siddiq, and Umar bin Khattab at Masjid an-Nabawi, with Arabic (full harakat), Latin, translation, and scholarly reference.'
  },
  {
    id: 'dua-hajar-aswad',
    moment: 'Hajar Aswad (Start of Each Tawaf Lap)',
    days: [4, 7, 8],
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَر',
    latin: 'Bismillahi wallahu akbar.',
    basis: 'Face Hajar Aswad and wave right hand (istilam) at the start of each lap (Bukhari 1613).',
    geminiPrompt:
      'Give authentic variations for istilam at Hajar Aswad and recommended dzikir/du\'a during Tawaf laps 1 to 7 in Mazhab Syafi\'i (since there is no single fixed du\'a per lap in sunnah). Provide Arabic with harakat, Latin, translation, and hadith sources.'
  },
  {
    id: 'dua-rukun-yamani',
    moment: 'Rukun Yamani -> Hajar Aswad',
    days: [4, 7, 8],
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّار',
    latin: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina \'adzaban-nar.',
    basis: 'QS 2:201; Sunan Abi Dawud 1892.',
    geminiPrompt:
      'Provide authentic Qur\'anic and Nabawi du\'a options to pair with Rabbana atina fid-dunya hasanah during Tawaf in Mazhab Syafi\'i, formatted with Arabic (full harakat), Latin, translation, and source references.'
  },
  {
    id: 'dua-post-tawaf',
    moment: '2 Rak\'at Post-Tawaf Prayer',
    days: [4, 7, 8],
    arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ  •  قُلْ هُوَ اللَّهُ أَحَدٌ',
    latin: 'Surah Al-Kafirun (Rak\'at 1), Surah Al-Ikhlas (Rak\'at 2) behind Maqam Ibrahim or anywhere in mosque.',
    basis: 'QS 2:125; Sahih Muslim 1218.',
    geminiPrompt:
      'Explain the sunnah recitation and recommended du\'a immediately after the 2 rak\'at sunnah Tawaf behind Maqam Ibrahim in Mazhab Syafi\'i, including Arabic (full harakat), Latin, translation, and source.'
  },
  {
    id: 'dua-zamzam',
    moment: 'Drinking Zamzam Water',
    days: [4, 5, 6, 7, 8],
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاء',
    latin: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa syifa\'an min kulli da\'.',
    basis: 'Narrated from Ibn Abbas (RA). Drink facing Qiblah with clear intention.',
    geminiPrompt:
      'Provide authentic du\'a variants and sunnah adab when drinking Zamzam water after Tawaf, with Arabic (full harakat), Latin, translation, and hadith/athar references.'
  },
  {
    id: 'dua-safa-start',
    moment: 'Safa Start (Sa\'i Lap 1 Only)',
    days: [4, 7],
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ... أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِه',
    latin: 'Innas-safa wal-marwata min sya\'a\'irillah... Abda\'u bima bada\'allahu bih.',
    basis: 'QS 2:158; Sahih Muslim 1218.',
    geminiPrompt:
      'Provide the complete verse QS 2:158 and authentic dzikir/du\'a variants recited while walking between Safa and Marwa (and between the green lights) in Mazhab Syafi\'i, with Arabic (full harakat), Latin, translation, and sources.'
  },
  {
    id: 'dua-safa-marwa-top',
    moment: 'Atop Safa & Marwa (3x + Personal Du\'a)',
    days: [4, 7],
    arabic:
      'اللَّهُ أَكْبَرُ (3x)، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِير، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الأَحْزَابَ وَحْدَه',
    latin:
      'Allahu akbar (3x). La ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa \'ala kulli syai\'in qadir, la ilaha illallahu wahdah, anjaza wa\'dah, wa nasara \'abdah, wa hazamal-ahzaba wahdah.',
    basis: 'Sahih Muslim 1218. Repeat 3 times facing Ka\'bah, interspersed with personal Indonesian du\'a.',
    geminiPrompt:
      'Provide authentic sunnah dzikir and short comprehensive du\'a (jawami\' ad-du\'a) to recite between the 3 repetitions atop Safa and Marwa, with Arabic (full harakat), Latin, translation, and hadith grading.'
  }
];
