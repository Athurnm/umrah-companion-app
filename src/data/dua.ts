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
    title: "Musafir Status (Jama' & Qashar Rules)",
    mosqueTag: 'Madinah & Makkah',
    days: [1, 2, 3, 4, 5, 6, 7, 8],
    summary:
      "Madinah = 2 full days (Dec 21-22); Makkah = 3 full days (Dec 24-26), excluding arrival/departure days — under the 4-full-day muqim threshold so Isya qashar (2 rakaat) stays valid in Makkah (if staying 4+ full days, majority Syafi'i scholars require 4 rakaat). Per Al-Majmu' (Imam an-Nawawi), qashar and safar jama' apply only after leaving departure city limits: Masjid Nabawi is inside Madinah, and following a muqim imam requires 4 rakaat (HR. Muslim no. 688, Ibn Abbas).",
    practicalFix:
      "If combining Ashar right after Dzuhur (4 rakaat) at Masjid Nabawi on Dec 23, praying Ashar 4 rakaat without qashar is the safer Syafi'i path (or pray Ashar once outside city bounds while Ashar time remains). In Makkah, pray Maghrib (3) + Isya qashar (2) solo or with your group after setting Niat Jama' Ta'khir on the train before Maghrib expires.",
    geminiPrompt:
      "Explain the Mazhab Syafi'i mu'tamad rules (Imam an-Nawawi, Al-Majmu') on Jama' Taqdim & Qashar inside Masjid Nabawi before leaving Madinah city limits (including HR. Muslim no. 688), plus Jama' Ta'khir Maghrib/Isya on the Haramain train and the 4-full-day Makkah stay rule for qashar."
  },
  {
    id: 'ruling-airplane-prayer',
    title: 'Praying on the Airplane (In-Flight & Transit)',
    mosqueTag: 'In-Flight / Transit',
    days: [1, 8],
    summary:
      'If a prayer window expires mid-flight and cannot be combined via Jama\' Ta\'khir, pray sitting as best you can toward Qiblah using wudhu (or tayammum on clean dust/seat back if no water). In Mazhab Syafi\'i this is li-hurmatil waqt.',
    practicalFix:
      'Use Jama\' Ta\'khir when landing before the next prayer ends. If praying mid-air on CGK-JED or JED-CGK, repeat (i\'adah) after landing only if key pillars like facing Qiblah or full purification could not be met.',
    geminiPrompt:
      'Explain the Mazhab Syafi\'i ruling on shalat li-hurmatil waqt on a long-haul airplane flight (10 hours CGK to Jeddah), including wudhu vs tayammum, facing Qiblah, and whether i\'adah (repeating the prayer) is required upon landing.'
  },
  {
    id: 'ruling-masjid-nabawi-raudhah',
    title: 'Masjid an-Nabawi & Raudhah Adab',
    mosqueTag: 'Masjid an-Nabawi & Raudhah',
    days: [2, 3, 4],
    summary:
      'One prayer inside Masjid an-Nabawi (including the expanded sections) carries 1,000x the reward of prayers elsewhere except Masjidil Haram (Bukhari 1190, Muslim 1394). The Raudhah sits between the Prophet\'s house and mimbar.',
    practicalFix:
      'Enter right foot first and perform 2 rakaat Tahiyyatul Masjid. Keep your Nusuk permit ready for Raudhah, speak softly at the Makam (QS 49:2), and turn to face the Qiblah (not the grave) when making personal du\'a.',
    geminiPrompt:
      'Summarize Mazhab Syafi\'i fiqh and adab for visiting Masjid an-Nabawi, praying inside the Raudhah, sending Salam to Rasulullah SAW, Abu Bakr, and Umar, and facing Qiblah for personal du\'a. Include authentic hadith references.'
  },
  {
    id: 'ruling-masjid-quba',
    title: 'Masjid Quba: Reward of an Umrah',
    mosqueTag: 'Masjid Quba',
    days: [3],
    summary:
      'Purifying oneself (wudhu) at home/hotel, walking or riding to Masjid Quba, and praying 2 rakaat earns the reward of an Umrah (Ibn Majah 1412, Tirmidzi 324; Prophet\'s regular Saturday visit in Bukhari 1193).',
    practicalFix:
      'Take wudhu at the Madinah hotel before boarding the City Tour bus on Tue Dec 22. Protect wudhu on the bus so you can pray 2 rakaat Tahiyyatul Masjid / Sunnah Quba right upon arriving.',
    geminiPrompt:
      'Explain the authentic hadith and Mazhab Syafi\'i fiqh ruling on visiting Masjid Quba in Madinah, including taking wudhu from the hotel beforehand, the niat for 2 rakaat prayer there, and combining it with Tahiyyatul Masjid.'
  },
  {
    id: 'ruling-madinah-ziarah',
    title: 'Jabal Uhud & Masjid Qiblatain Adab',
    mosqueTag: 'Uhud & Qiblatain',
    days: [3],
    summary:
      'Masjid Qiblatain marks the revelation redirecting the Qiblah from Baytul Maqdis to the Ka\'bah (QS 2:144). Jabal Uhud holds the graves of Sayyidina Hamzah (RA) and the Shuhada Uhud.',
    practicalFix:
      'Offer calm Salam to the Shuhada Uhud and pray for them facing Qiblah. If entering Masjid Qiblatain, pray standard 2 rakaat Tahiyyatul Masjid. Avoid wiping walls or taking soil/stones for tabarruk.',
    geminiPrompt:
      'In Mazhab Syafi\'i, explain the sunnah adab for visiting Jabal Uhud cemetery (Shuhada Uhud) and passing/entering Masjid Qiblatain during a Madinah ziarah tour, including recommended Salam phrasing and practices to avoid.'
  },
  {
    id: 'ruling-miqat-bir-ali',
    title: 'Miqat Bir Ali (Dzul Hulaifah) Protocol',
    mosqueTag: 'Masjid Bir Ali (Dzul Hulaifah)',
    days: [4],
    summary:
      "Dzul Hulaifah (Bir Ali) is the Miqat established for travelers departing Madinah toward Makkah (Bukhari 1524). Entering Ihram beyond the Miqat without excuse incurs a dam penalty in Mazhab Syafi'i. Check-out & bus both leave at 14:00 AST; Haramain train is now 16:50 AST (~50 min buffer from ~16:00 station arrival).",
    practicalFix:
      "Complete mandi sunnah ihram (combined with mandi wajib if needed), shaving, and nail trimming at the hotel before Dzuhur, and pack bags before heading to Nabawi. After Dzuhur, change into Ihram #1 (men may wear underwear until Bir Ali) and descend to the lobby 15m early (13:45). At Bir Ali, men MUST remove underwear before speaking Niat Umrah, then recite Talbiyah clearly aloud. Boxed dinner from Madinah is distributed on the train.",
    geminiPrompt:
      "Provide a step-by-step Mazhab Syafi'i checklist for entering Ihram at Miqat Bir Ali (Dzul Hulaifah) with a 14:00 hotel check-out/bus and 16:50 Haramain High-Speed Train to Makkah, including underwear removal rules for men before Niat Ihram and speaking Talbiyah aloud."
  },
  {
    id: 'ruling-masjidil-haram',
    title: 'Masjidil Haram & Hijr Ismail Rulings',
    mosqueTag: 'Masjidil Haram',
    days: [4, 5, 6, 7, 8],
    summary:
      'One prayer in Masjidil Haram multiplies to 100,000x reward (Ahmad, Ibn Majah 1406). Hijr Ismail (Hatim) is part of the original Ka\'bah structure (Bukhari 1584), so praying inside it counts as praying inside the Ka\'bah.',
    practicalFix:
      'When able and entering without a separate obligation, Tawaf serves as Tahiyyatul Masjid (otherwise pray 2 rakaat). Never cut through Hijr Ismail during Tawaf, as that invalidates the lap.',
    geminiPrompt:
      'Explain Mazhab Syafi\'i fiqh regarding Masjidil Haram: the 100,000x prayer reward scope, using Tawaf vs 2 rakaat as Tahiyyatul Masjid, and why walking through Hijr Ismail invalidates a Tawaf circuit.'
  },
  {
    id: 'ruling-tawaf-wudhu',
    title: 'Tawaf Wudhu with Spouse',
    mosqueTag: 'Masjidil Haram',
    days: [4, 7],
    summary:
      'Direct skin-to-skin contact between husband and wife breaks wudhu in the relied-upon Mazhab Syafi\'i view (QS An-Nisa\': 43).',
    practicalFix:
      'Hold your spouse\'s sleeve, fabric, or sling strap during crowded circuits so skin does not touch.',
    geminiPrompt:
      'According to Mazhab Syafi\'i fiqh, explain the ruling on skin-to-skin contact between husband and wife during Tawaf, what breaks wudhu, and practical preventative solutions in Masjidil Haram crowds.'
  },
  {
    id: 'ruling-sai-wudhu',
    title: 'Sa\'i & Wudhu Status',
    mosqueTag: 'Masjidil Haram',
    days: [4, 7],
    summary:
      'Wudhu is sunnah (not a condition of validity) during Sa\'i between Safa and Marwa.',
    practicalFix:
      'If wudhu breaks mid-Sa\'i, finish Sa\'i cleanly before renewing wudhu for prayer.',
    geminiPrompt:
      'In Mazhab Syafi\'i, explain the ruling on losing wudhu during Sa\'i between Safa and Marwa, including scholarly basis and recommended adab.'
  },
  {
    id: 'ruling-jumat-haram',
    title: 'Shalat Jum\'at as Musafir in Haram (Fri Dec 25)',
    mosqueTag: 'Masjidil Haram · Jum\'at',
    days: [6],
    summary:
      'In Mazhab Syafi\'i, Shalat Jum\'at is excused for a musafir, yet attending Jum\'at in congregation at Masjidil Haram is valid, completely replaces Dzuhur, and carries greater reward.',
    practicalFix:
      'Take sunnah ghusl, wear clean modest clothes, leave the hotel by 10:30 AST with prayer mat and Zamzam bottle, read Surah Al-Kahfi, and prioritize du\'a in the final hour before Maghrib (sa\'atul ijabah).',
    geminiPrompt:
      'Explain the Mazhab Syafi\'i ruling on a musafir attending Shalat Jum\'at at Masjidil Haram in Makkah, including sunnah acts on Friday, reading Surah Al-Kahfi, and combining/praying Ashar afterward.'
  },
  {
    id: 'ruling-miqat-jironah',
    title: 'Miqat Ji\'ronah & Arafah Ziarah',
    mosqueTag: 'Masjid Ji\'ronah & Arafah',
    days: [7],
    summary:
      'In Mazhab Syafi\'i, Ji\'ronah is regarded as the highest-virtue Makkan Miqat for a repeat Umrah because Rasulullah SAW entered Ihram there after the Battle of Hunain (followed by Tan\'im and Hudaibiyah).',
    practicalFix:
      'At Arafah and Jabal Rahmah, raise your hands for du\'a facing the Qiblah (not the stone pillar) and avoid writing names on rocks. At Masjid Ji\'ronah, pray 2 rakaat Sunnah Ihram before speaking Niat for the 2nd Umrah.',
    geminiPrompt:
      'Explain why Masjid Ji\'ronah is prioritized as the best Miqat outside Tanah Haram in Mazhab Syafi\'i for a second Umrah, plus adab when visiting Arafah, Jabal Rahmah, Muzdalifah, and Mina during a city tour.'
  },
  {
    id: 'ruling-jironah-lunch',
    title: 'Ji\'ronah Miqat & Hotel Lunch (Sat Dec 26)',
    mosqueTag: 'Masjid Ji\'ronah',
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
    mosqueTag: 'Masjidil Haram',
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
    mosqueTag: 'Masjidil Haram',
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
    id: 'dua-mandi-ihram',
    moment: 'Mandi Sunnah Ihram (di Hotel)',
    days: [4, 7],
    arabic: 'نَوَيْتُ الْغُسْلَ لِلْإِحْرَامِ سُنَّةً لِلّٰهِ تَعَالَى',
    latin: 'Nawaitul-ghusla lil-ihrāmi sunnatan lillāhi ta‘ālā.',
    variants: [
      {
        label: 'Mandi Sunnah Ihram Saja',
        arabic: 'نَوَيْتُ الْغُسْلَ لِلْإِحْرَامِ سُنَّةً لِلّٰهِ تَعَالَى',
        latin: 'Nawaitul-ghusla lil-ihrāmi sunnatan lillāhi ta‘ālā.',
        translation: '"Saya niat mandi untuk ihram sunnah karena Allah Ta\'ala."'
      },
      {
        label: 'Gabung Mandi Wajib (Hadas Besar) & Sunnah Ihram',
        arabic: 'نَوَيْتُ الْغُسْلَ لِرَفْعِ الْحَدَثِ الْأَكْبَرِ وَلِلْإِحْرَامِ فَرْضًا وَسُنَّةً لِلّٰهِ تَعَالَى',
        latin: 'Nawaitul-ghusla liraf‘il-hadatsil-akbari wa lil-ihrāmi fardhan wa sunnatan lillāhi ta‘ālā.',
        translation: '"Saya niat mandi untuk mengangkat hadas besar dan untuk ihram karena Allah Ta\'ala."'
      }
    ],
    basis:
      "HR. Tirmidzi no. 830 (Zaid bin Tsabit). In Mazhab Syafi'i, niat resides in the heart while verbalizing beforehand is sunnah; mandi wajib and sunnah ihram can be combined in one bath. Complete shaving & nail trimming before Niat Ihram.",
    geminiPrompt:
      "Explain the Mazhab Syafi'i ruling and sunnah steps for combining mandi wajib (hadas besar) with mandi sunnah ihram before heading to Miqat Bir Ali, including HR. Tirmidzi no. 830."
  },
  {
    id: 'dua-jama-taqdim-dzuhur',
    moment: "Jama' Taqdim Dzuhur & Ashar (Masjid Nabawi)",
    days: [4],
    arabic:
      'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مَجْمُوْعًا بِالْعَصْرِ جَمْعَ تَقْدِيْمٍ مَأْمُوْمًا لِلّٰهِ تَعَالَى',
    latin: 'Ushallī fardhazh-zhuhri arba‘a raka‘ātin majmū‘an bil-‘ashri jam‘a taqdīmin ma’mūman lillāhi ta‘ālā.',
    variants: [
      {
        label: 'Dzuhur 4 Rakaat (Berjamaah sebagai Makmum)',
        arabic:
          'أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مَجْمُوْعًا بِالْعَصْرِ جَمْعَ تَقْدِيْمٍ مَأْمُوْمًا لِلّٰهِ تَعَالَى',
        latin:
          'Ushallī fardhazh-zhuhri arba‘a raka‘ātin majmū‘an bil-‘ashri jam‘a taqdīmin ma’mūman lillāhi ta‘ālā.',
        translation:
          '"Saya niat shalat fardhu Dzuhur empat rakaat di-jama\' taqdim bersama Ashar sebagai makmum karena Allah Ta\'ala."'
      },
      {
        label: 'Ashar 2 Rakaat Qashar (atau 4 Rakaat Tanpa Qashar)',
        arabic:
          'أُصَلِّي فَرْضَ الْعَصْرِ رَكْعَتَيْنِ قَصْرًا مَجْمُوْعًا إِلَى الظُّهْرِ جَمْعَ تَقْدِيْمٍ لِلّٰهِ تَعَالَى',
        latin:
          'Ushallī fardhal-‘ashri rak‘ataini qashran majmū‘an ilazh-zhuhri jam‘a taqdīmin lillāhi ta‘ālā.',
        translation:
          '"Saya niat shalat fardhu Ashar dua rakaat secara qashar, di-jama\' taqdim ke Dzuhur karena Allah Ta\'ala."'
      }
    ],
    basis:
      "Mazhab Syafi'i: niat jama' taqdim must be held in heart before salam of the 1st prayer, with tartib (Dzuhur first) and muwalat (no long gap). Add مَأْمُوْمًا (makmum) or إِمَامًا (imam) if congregational. Note (Al-Majmu'): Masjid Nabawi is still inside Madinah city limits, so replacing رَكْعَتَيْنِ قَصْرًا with أَرْبَعَ رَكَعَاتٍ (arba'a raka'atin, 4 rakaat without qashar) is safer if combining Ashar inside the city.",
    geminiPrompt:
      "Explain the Mazhab Syafi'i conditions for Jama' Taqdim Dzuhur & Ashar at Masjid Nabawi (niat, tartib, muwalat) and why Al-Majmu' cautions against qashar before leaving Madinah city limits."
  },
  {
    id: 'dua-niat-umrah',
    moment: 'Niat Umrah (at Miqat)',
    days: [4, 7],
    arabic: 'نَوَيْتُ الْعُمْرَةَ وَأَحْرَمْتُ بِهَا لِلّٰهِ تَعَالَى لَبَّيْكَ اللّٰهُمَّ عُمْرَةً',
    latin: 'Nawaitul-‘umrata wa ahramtu bihā lillāhi ta‘ālā. Labbaikallāhumma ‘umratan.',
    variants: [
      {
        label: "Niat Umrah (di Miqat Bir Ali / Ji'ronah)",
        arabic: 'نَوَيْتُ الْعُمْرَةَ وَأَحْرَمْتُ بِهَا لِلّٰهِ تَعَالَى',
        latin: 'Nawaitul-‘umrata wa ahramtu bihā lillāhi ta‘ālā.',
        translation: '"Saya niat umrah dan berihram untuknya karena Allah Ta\'ala."'
      },
      {
        label: 'Lafal Ringkas Talbiyah Umrah',
        arabic: 'لَبَّيْكَ اللّٰهُمَّ عُمْرَةً',
        latin: 'Labbaikallāhumma ‘umratan.',
        translation: '"Aku penuhi panggilan-Mu ya Allah untuk berumrah."'
      }
    ],
    basis:
      'Men must remove underwear at Bir Ali BEFORE speaking Niat Ihram. HR. Bukhari no. 1549 & Muslim no. 1184; HR. Abu Dawud no. 1814 & Tirmidzi no. 829 (men raise voice clearly for Talbiyah).',
    geminiPrompt:
      "Provide authentic alternative phrasings for Niat Umrah at Miqat according to Mazhab Syafi'i, including conditional niat (isytirat) if needed. Format each with Arabic (full harakat), Latin transliteration, Indonesian/English translation, and fiqh source."
  },
  {
    id: 'dua-talbiyah',
    moment: 'Talbiyah (Miqat -> Tawaf)',
    days: [4, 7],
    arabic:
      'لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيْكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيْكَ لَكَ',
    latin:
      'Labbaikallāhumma labbaik, labbaika lā syarīka laka labbaik, innal-hamda wan-ni‘mata laka wal-mulk, lā syarīka lak.',
    basis:
      'HR. Bukhari no. 1549 & Muslim no. 1184; HR. Abu Dawud no. 1814 & Tirmidzi no. 829 (recommended for men to recite clearly aloud). Stop Talbiyah upon starting Tawaf.',
    geminiPrompt:
      "Give authentic sunnah variations or accompanying shalawat and du'a recited after Talbiyah in Mazhab Syafi'i from Miqat until reaching Masjidil Haram. Include Arabic with harakat, Latin, translation, and hadith grading."
  },
  {
    id: 'dua-jama-takhir-maghrib',
    moment: "Jama' Ta'khir Qashar Maghrib & Isya (Kereta -> Makkah)",
    days: [4],
    arabic: 'نَوَيْتُ تَأْخِيْرَ الْمَغْرِبِ إِلَى الْعِشَاءِ جَمْعَ تَأْخِيْرٍ لِلّٰهِ تَعَالَى',
    latin: 'Nawaitu ta’khīral-maghribi ilal-‘isyā’i jam‘a ta’khīrin lillāhi ta‘ālā.',
    variants: [
      {
        label: 'Niat Menunda Maghrib (Di Kereta Saat Waktu Maghrib Masuk)',
        arabic: 'نَوَيْتُ تَأْخِيْرَ الْمَغْرِبِ إِلَى الْعِشَاءِ جَمْعَ تَأْخِيْرٍ لِلّٰهِ تَعَالَى',
        latin: 'Nawaitu ta’khīral-maghribi ilal-‘isyā’i jam‘a ta’khīrin lillāhi ta‘ālā.',
        translation: '"Saya niat menunda shalat Maghrib ke waktu Isya sebagai jama\' ta\'khir karena Allah Ta\'ala."'
      },
      {
        label: 'Shalat Maghrib 3 Rakaat (Setiba di Masjidil Haram)',
        arabic:
          'أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مَجْمُوْعًا بِالْعِشَاءِ جَمْعَ تَأْخِيْرٍ لِلّٰهِ تَعَالَى',
        latin:
          'Ushallī fardhal-maghribi tsalātsa raka‘ātin majmū‘an bil-‘isyā’i jam‘a ta’khīrin lillāhi ta‘ālā.',
        translation:
          '"Saya niat shalat fardhu Maghrib tiga rakaat di-jama\' ta\'khir bersama Isya karena Allah Ta\'ala."'
      },
      {
        label: 'Shalat Isya 2 Rakaat Qashar',
        arabic:
          'أُصَلِّي فَرْضَ الْعِشَاءِ رَكْعَتَيْنِ قَصْرًا مَجْمُوْعًا بِالْمَغْرِبِ جَمْعَ تَأْخِيْرٍ لِلّٰهِ تَعَالَى',
        latin:
          'Ushallī fardhal-‘isyā’i rak‘ataini qashran majmū‘an bil-maghribi jam‘a ta’khīrin lillāhi ta‘ālā.',
        translation:
          '"Saya niat shalat fardhu Isya dua rakaat secara qashar, di-jama\' ta\'khir bersama Maghrib karena Allah Ta\'ala."'
      }
    ],
    basis:
      "Al-Majmu' Imam an-Nawawi: two validity conditions — (1) intend ta'khir in heart before Maghrib expires on the train, (2) remain in musafir status until both prayers finish. Add مَأْمُوْمًا / إِمَامًا if in congregation. If staying in Makkah 4+ full days (excluding arrival/departure), replace رَكْعَتَيْنِ قَصْرًا with أَرْبَعَ رَكَعَاتٍ (4 rakaat).",
    geminiPrompt:
      "Explain the Mazhab Syafi'i validity conditions for Jama' Ta'khir Maghrib & Isya while riding the Haramain train from Madinah to Makkah, including the 4-full-day stay threshold for Isya qashar."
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
