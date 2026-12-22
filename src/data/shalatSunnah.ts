import type { ShalatSunnahGuide } from '../types';

export const SHALAT_SUNNAH_GUIDES: ShalatSunnahGuide[] = [
  // ============================================================
  // GROUP 1: TRIP & LOCATION (6 cards)
  // ============================================================
  {
    id: 'shalat-safar',
    name: 'Shalat Sunnah Safar',
    scope: 'trip',
    locationBadge: 'Before Travel',
    days: [0, 1, 8],
    rakaat: '2 rakaat',
    bestTime: 'At home or transit hotel right before departing for the airport or return trip.',
    virtue:
      'Entrusting family, belongings, and safe passage to Allah before setting out on a journey (Imam an-Nawawi, Al-Adzkar).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ السَّفَرِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatas-safari rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the travel sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Perform wudhu cleanly before leaving your home or hotel.',
      'Pray 2 rakaat calmly: after Al-Fatihah, recite Surah Al-Kafirun in rakaat 1 and Surah Al-Ikhlas in rakaat 2.',
      'Close with salam, then recite Ayat al-Kursi and Surah Al-Quraisy for safety in transit.',
      "Follow with the travel du'a before stepping out the door."
    ],
    doa: {
      title: 'Doa Safar (Journey Protection)',
      arabic:
        'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ',
      latin:
        "Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun. Allahumma inna nas'aluka fi safarina hadzal-birra wat-taqwa wa minal-'amali ma tardha. Allahumma hawwin 'alaina safarana hadza watwi 'anna bu'dah.",
      translation:
        'Glory be to Him who has subjected this to us, though we were unable to do so, and to our Lord we will return. O Allah, we ask You on this journey for righteousness, piety, and deeds that please You. O Allah, ease our journey and shorten its distance for us.',
      basis: 'Sahih Muslim 1342; QS Az-Zukhruf: 13-14.'
    }
  },
  {
    id: 'shalat-raudhah',
    name: 'Shalat Sunnah in Raudhah',
    scope: 'trip',
    locationBadge: 'Raudhah, Nabawi',
    days: [2, 3],
    rakaat: '2 rakaat (or more if space permits)',
    bestTime: 'During your confirmed Nusuk permit window at Masjid an-Nabawi.',
    virtue:
      'Rasulullah SAW said: "What is between my house and my pulpit is a garden (Raudhah) from the gardens of Paradise" (Bukhari 1196, Muslim 1391).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الرَّوْضَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatar-raudhati rak'ataini lillahi ta'ala (or Sunnah Mutlaq / Tahiyyatul Masjid).",
      translation: 'I intend to pray two rakaat of sunnah prayer in the Raudhah for Allah the Almighty.'
    },
    howToSteps: [
      'Arrive early with your Nusuk QR permit and calm your heart while queueing.',
      'Step onto the green carpet gently without pushing fellow pilgrims.',
      'Pray 2 rakaat of Tahiyyatul Masjid or Sunnah Mutlaq (any short surahs you know calmly).',
      "Immediately ask for your main life du'a and family du'a titipan in sujud or after salam, then make space for others when marshals signal."
    ],
    doa: {
      title: "Comprehensive Du'a in Raudhah (Jawami' ad-Du'a)",
      arabic:
        'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ وَالتُّقَىٰ وَالْعَفَافَ وَالْغِنَىٰ',
      latin:
        "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adzaban-nar. Allahumma inni as'alukal-huda wat-tuqa wal-'afafa wal-ghina.",
      translation:
        'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the torment of the Fire. O Allah, I ask You for guidance, piety, chastity, and contentment.',
      basis: 'QS 2:201; Sahih Muslim 2721.'
    }
  },
  {
    id: 'shalat-quba',
    name: 'Shalat Sunnah Masjid Quba',
    scope: 'trip',
    locationBadge: 'Masjid Quba',
    days: [3],
    rakaat: '2 rakaat',
    bestTime: 'Morning City Tour on Tue Dec 22 (leave hotel already in wudhu).',
    virtue:
      '"Whoever purifies himself at home, then comes to Masjid Quba and prays one prayer there, has a reward like that of an Umrah" (Ibn Majah 1412, Tirmidzi 324).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ مَسْجِدِ قُبَاءَ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnata masjidi quba'a rak'ataini lillahi ta'ala (may combine with Tahiyyatul Masjid).",
      translation: 'I intend to pray two rakaat of sunnah prayer in Masjid Quba for Allah the Almighty.'
    },
    howToSteps: [
      'Perform wudhu carefully at your Madinah hotel before boarding the tour bus.',
      "Maintain wudhu on the way; if it breaks, renew it at Masjid Quba's ablution area.",
      'Enter right foot first and pray 2 rakaat calmly (Surah Al-Kafirun & Al-Ikhlas are recommended).',
      "Make brief gratitude du'a asking for accepted Umrah and steadfastness."
    ],
    doa: {
      title: 'Doa After Shalat at Masjid Quba',
      arabic:
        'اللَّهُمَّ تَقَبَّلْ مِنِّي صَلَاتِي وَاجْعَلْهَا كَأَجْرِ عُمْرَةٍ مَقْبُولَةٍ، اللَّهُمَّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَبَارِكْ لَنَا فِي زِيَارَتِنَا وَعُمْرَتِنَا',
      latin:
        "Allahumma taqabbal minni shalati waj'alha ka'ajri 'umratin maqbulah. Allahummaj-'al hadzal-balada aminan wa barik lana fi ziyaratina wa 'umratina.",
      translation:
        'O Allah, accept my prayer and grant it the reward of an accepted Umrah. O Allah, keep this city safe and bless our visit and our Umrah.',
      basis: "Recommended personal du'a inspired by Ibn Majah 1412 and QS 14:35."
    }
  },
  {
    id: 'shalat-ihram',
    name: 'Shalat Sunnah Ihram',
    scope: 'trip',
    locationBadge: "Miqat Bir Ali & Ji'ronah",
    days: [4, 7],
    rakaat: '2 rakaat',
    bestTime: 'At the Miqat mosque right before speaking Niat Umrah (unless joining a fardhu prayer).',
    virtue:
      "Sunnah preceding Ihram at the Miqat as practiced by Rasulullah SAW at Dzul Hulaifah and Ji'ronah (Bukhari 1534).",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْإِحْرَامِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-ihrami rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the Ihram sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Complete ghusl, trim nails, and wear clean unscented Ihram garments before arriving at Miqat.',
      "Pray 2 rakaat at Masjid Bir Ali (Dec 23) or Masjid Ji'ronah (Dec 26). Recite Al-Kafirun in rakaat 1 and Al-Ikhlas in rakaat 2.",
      'If a fardhu prayer is in progress or time is very tight (Bir Ali -> train window), the fardhu prayer suffices in place of Sunnah Ihram.',
      'Immediately after salam (before leaving the Miqat boundary), speak Niat Umrah and recite Talbiyah.'
    ],
    doa: {
      title: 'Doa After Sunnah Ihram (Entering Umrah)',
      arabic:
        'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي، اللَّهُمَّ إِنِّي أُحَرِّمُ نَفْسِي مِنَ النِّسَاءِ وَالطِّيبِ وَمَا نَهَيْتَ عَنْهُ فِي الْإِحْرَامِ',
      latin:
        "Allahumma inni uridul-'umrata fayassirha li wa taqabbalha minni. (Then recite Niat Umrah & Talbiyah.)",
      translation:
        'O Allah, I intend to perform Umrah, so make it easy for me and accept it from me.',
      basis: "Classical Mazhab Syafi'i phrasing (Al-Adzkar / Manasik guide)."
    }
  },
  {
    id: 'shalat-tawaf',
    name: "Shalat Sunnah Ba'da Tawaf",
    scope: 'trip',
    locationBadge: 'Maqam Ibrahim / Haram',
    days: [4, 7, 8],
    rakaat: '2 rakaat',
    bestTime: "Immediately after completing 7 laps of Tawaf (before drinking Zamzam & Sa'i).",
    virtue:
      'Commanded by QS 2:125: "Take the standing place of Ibrahim as a place of prayer." Valid anywhere in Masjidil Haram if behind Maqam Ibrahim is crowded.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الطَّوَافِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatat-tawafi rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the post-Tawaf sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'After lap 7, move calmly behind Maqam Ibrahim without blocking the Tawaf flow (or anywhere open inside Masjidil Haram).',
      'Recite Surah Al-Kafirun in rakaat 1 and Surah Al-Ikhlas in rakaat 2 (Sahih Muslim 1218).',
      'Keep both rakaat concise and focused; avoid crowding behind the shrine.',
      "Make du'a after salam, then drink Zamzam facing the Ka'bah before starting Sa'i."
    ],
    doa: {
      title: 'Doa After 2 Rakaat Tawaf',
      arabic:
        'اللَّهُمَّ إِنَّكَ تَعْلَمُ سِرِّي وَعَلَانِيَتِي فَاقْبَلْ مَعْذِرَتِي، وَتَعْلَمُ حَاجَتِي فَأَعْطِنِي سُؤْلِي، وَتَعْلَمُ مَا فِي نَفْسِي فَاغْفِرْ لِي ذُنُوبِي',
      latin:
        "Allahumma innaka ta'lamu sirri wa 'alaniyati faqbal ma'dzirati, wa ta'lamu hajati fa'a'tini su'li, wa ta'lamu ma fi nafsi faghfir li dzunubi.",
      translation:
        'O Allah, You know my secret and open deeds, so accept my plea for forgiveness. You know my needs, so grant what I ask. You know what is in my soul, so forgive my sins.',
      basis: "Traditional Haramayn post-Tawaf supplication (Imam an-Nawawi notes personal du'a is open)."
    }
  },
  {
    id: 'shalat-pulang-safar',
    name: 'Shalat Pulang Safar',
    scope: 'trip',
    locationBadge: 'Arrival / Return Mosque',
    days: [1, 4, 8],
    rakaat: '2 rakaat',
    bestTime: 'At the nearest mosque straight upon returning home or arriving back from travel.',
    virtue:
      'Sahih al-Bukhari no. 2097 and 2604, plus Sahih Muslim no. 715, record the Prophet ﷺ going straight to the mosque to pray two rakaat upon reaching Madinah from a journey.',
    fiqhNote:
      'Imam an-Nawawi classifies Shalat Pulang Safar separately from Tahiyyatul Masjid. On tight arrivals, combining the intention with Tahiyyatul Masjid is permitted in Mazhab Syafi\'i.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْقُدُومِ مِنَ السَّفَرِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-qudumi minas-safari rak'ataini lillahi ta'ala.",
      translation:
        'I intend to pray two rakaat of the sunnah prayer upon returning from travel for Allah the Almighty.'
    },
    howToSteps: [
      'When arriving back in your hometown (or settling into your destination city), head to the mosque with wudhu before going straight home if practical.',
      'Pray 2 calm rakaat of gratitude (Al-Kafirun in rakaat 1 and Al-Ikhlas in rakaat 2, or any short surahs).',
      'Thank Allah for safe passage and ask that your Umrah and good deeds be accepted.'
    ],
    doa: {
      title: 'Doa Returning Home from Travel',
      arabic:
        'آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ، اللَّهُمَّ تَقَبَّلْ مِنَّا عُمْرَتَنَا وَاجْعَلْهَا عُمْرَةً مَقْبُولَةً',
      latin:
        "Ayibuna, ta'ibuna, 'abiduna, lirabbina hamidun. Allahumma taqabbal minna 'umratana waj'alha 'umratan maqbulah.",
      translation:
        'We are returning, repenting, worshipping, and praising our Lord. O Allah, accept our Umrah from us and make it an accepted Umrah.',
      basis: 'Sahih Muslim 1344 (returning phrase); Sahih al-Bukhari 2097, 2604 & Sahih Muslim 715.'
    }
  },

  // ============================================================
  // GROUP 2: DAILY & MOSQUE ROUTINE (10 cards)
  // ============================================================
  {
    id: 'shalat-rawatib',
    name: "Shalat Rawatib Mu'akkadah",
    scope: 'daily-mosque',
    cadenceBadge: "10 Rakaat · Mu'akkadah",
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: "10 rakaat daily (Mazhab Syafi'i; sets of 2)",
    bestTime: '2 before Subuh, 2 before Dzuhur, 2 after Dzuhur, 2 after Maghrib, 2 after Isya.',
    virtue:
      'Consistent prophetic sunnah accompanying the five obligatory prayers. Keeping the 2 rakaat before Subuh is especially emphasized even during travel (Bukhari 1180, Muslim 725).',
    fiqhNote:
      "Standard Mazhab Syafi'i splits the 22 daily Rawatib rakaat into 10 mu'akkadah (listed here) and 12 ghairu mu'akkadah (moving the extra 2 before Dzuhur into ghairu mu'akkadah). Listing 12 mu'akkadah follows Umm Habibah's narration (Sahih Muslim 728, HR. Tirmidzi 414), treated as mu'akkadah in Hanafi fiqh.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الصُّبْحِ قَبْلِيَّةً رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatash-shubhi / dzuhri / maghribi / 'isya'i qabliyatan (or ba'diyatan) rak'ataini lillahi ta'ala.",
      translation:
        'I intend to pray two rakaat of the sunnah prayer before/after [prayer name] for Allah the Almighty.'
    },
    howToSteps: [
      'Before Subuh: 2 light rakaat (Al-Kafirun & Al-Ikhlas). The Prophet ﷺ never left these even while traveling.',
      'Before Dzuhur: 2 rakaat. After Dzuhur: 2 rakaat.',
      'After Maghrib: 2 rakaat. After Isya: 2 rakaat.',
      'You may fold Tahiyyatul Masjid into any Qabliyah prayer if arriving at the mosque right before fardhu.'
    ],
    doa: {
      title: 'Doa After Sunnah Subuh / Rawatib',
      arabic:
        'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
      latin:
        "Ya Hayyu ya Qayyum birahmatika astaghits, ashlih li sya'ni kullahu wa la takilni ila nafsi tharfata 'ain.",
      translation:
        'O Ever-Living, O Sustainer, in Your mercy I seek relief. Set right all of my affairs and do not leave me to myself even for the blink of an eye.',
      basis: "Sunan an-Nasa'i (As-Sunan al-Kubra); Hakim 1/545 (hasan)."
    }
  },
  {
    id: 'shalat-rawatib-ghairu',
    name: "Shalat Rawatib Ghairu Mu'akkadah",
    scope: 'daily-mosque',
    cadenceBadge: "12 Rakaat · Ghairu Mu'akkadah",
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: "12 rakaat daily (Mazhab Syafi'i; sets of 2)",
    bestTime: '2 extra before Dzuhur, 2 extra after Dzuhur, 4 before Ashar, 2 before Maghrib, 2 before Isya.',
    virtue:
      'Completes the full 22 daily Rawatib rakaat in Mazhab Syafi\'i, bringing extra mercy and protection for whoever maintains them.',
    fiqhNote:
      'HR. Tirmidzi mentions protection from Hellfire for keeping 4 before and 4 after Dzuhur. HR. Abu Dawud no. 1271 separately encourages 4 rakaat before Ashar ("May Allah have mercy on one who prays four before Ashar").',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْعَصْرِ قَبْلِيَّةً رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin:
        "Ushalli sunnatal-'ashri / dzuhri / maghribi / 'isya'i qabliyatan (or ba'diyatan) rak'ataini lillahi ta'ala.",
      translation:
        'I intend to pray two rakaat of the non-emphasized sunnah prayer before/after [prayer name] for Allah the Almighty.'
    },
    howToSteps: [
      'Dzuhur add-on: 2 additional rakaat before (total 4, prayed 2+2) and 2 additional rakaat after (total 4, prayed 2+2).',
      'Before Ashar: 4 rakaat in two sets of 2 with salam after each pair.',
      'Before Maghrib: 2 light rakaat between adzan and iqamah (or before standing for fardhu).',
      'Before Isya: 2 rakaat between adzan and iqamah.'
    ],
    doa: {
      title: 'Brief Supplication After Sunnah Prayer',
      arabic:
        'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
      latin: "Allahumma a'inni 'ala dzikrika wa syukrika wa husni 'ibadatik.",
      translation:
        'O Allah, help me to remember You, thank You, and worship You in the best manner.',
      basis: 'Sunan Abi Dawud 1522; HR. Tirmidzi (4+4 Dzuhur); HR. Abu Dawud 1271 (4 before Ashar).'
    }
  },
  {
    id: 'shalat-tahiyyatul-masjid',
    name: 'Shalat Tahiyyatul Masjid',
    scope: 'daily-mosque',
    cadenceBadge: 'Every Mosque Entry',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Upon entering any mosque (Nabawi, Quba, Haram, or home mosque) before sitting down.',
    virtue:
      'Honoring the house of Allah: "If one of you enters a mosque, let him pray two rakaat before he sits" (Sahih al-Bukhari no. 1163 & 444; Sahih Muslim no. 714).',
    fiqhNote:
      "You can fold Tahiyyatul Masjid's intention into a Rawatib prayer if you arrive right before fardhu. In Mazhab Syafi'i, cause-based prayers like Tahiyyatul Masjid stay permitted even during the 5 prohibited times. At Masjidil Haram, entering specifically for Tawaf lets Tawaf serve as Tahiyyatul Masjid.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ تَحِيَّةِ الْمَسْجِدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnata tahiyyatil-masjidi rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat greeting the mosque for Allah the Almighty.'
    },
    howToSteps: [
      "Step in with your right foot and recite the mosque-entry du'a.",
      'Remain standing until you reach an open spot, then pray 2 rakaat before sitting.',
      'Recite Surah Al-Kafirun (rakaat 1) and Surah Al-Ikhlas (rakaat 2), or any short surah.'
    ],
    doa: {
      title: "Dzikir & Du'a After Tahiyyatul Masjid",
      arabic:
        'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ. اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ وَاغْفِرْ لِي ذُنُوبِي',
      latin:
        "Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar. Allahummaf-tah li abwaba rahmatika waghfir li dzunubi.",
      translation:
        'Glory be to Allah, praise be to Allah, there is no god worthy of worship except Allah, and Allah is the Greatest. O Allah, open for me the doors of Your mercy and forgive my sins.',
      basis: "Sahih Muslim 713 (entry du'a); Sahih al-Bukhari 1163; standard Baqiyat ash-Shalihat."
    }
  },
  {
    id: 'shalat-wudhu',
    name: 'Shalat Sunnah Wudhu / Syukrul Wudhu',
    scope: 'daily-mosque',
    cadenceBadge: "After Wudhu · Mu'akkadah",
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Shortly after completing wudhu (before water dries, or upon reaching your prayer spot).',
    virtue:
      'Grounded in the narration of Bilal\'s footsteps heard in Paradise (Sahih al-Bukhari no. 443 & 160; Sahih Muslim no. 715 & 234).',
    fiqhNote:
      "Mazhab Syafi'i classifies Sunnah Wudhu as mu'akkadah. As a cause-based prayer, it stays permitted even during prohibited times, and on busy days you may combine its intention with another 2-rakaat sunnah (such as Tahiyyatul Masjid or Rawatib).",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْوُضُوءِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-wudhu'i rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the sunnah prayer after wudhu for Allah the Almighty.'
    },
    howToSteps: [
      'Complete wudhu calmly and thoroughly, then recite the post-wudhu syahadah.',
      'Stand promptly and pray 2 focused rakaat without letting worldly thoughts intrude (per Bukhari 160 & Muslim 234).',
      'Ask Allah for forgiveness and steadfastness in worship.'
    ],
    doa: {
      title: "Doa After Wudhu & Syukrul Wudhu",
      arabic:
        'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
      latin:
        "Asyhadu an la ilaha illallah wahdahu la syarika lahu wa asyhadu anna Muhammadan 'abduhu wa rasuluh. Allahummaj-'alni minat-tawwabina waj-'alni minal-mutathahhirin.",
      translation:
        'I bear witness that none has the right to be worshipped except Allah alone without partner, and Muhammad is His servant and Messenger. O Allah, make me among those who constantly repent and those who purify themselves.',
      basis: 'Sahih Muslim 234; Sunan at-Tirmidzi 55; Sahih al-Bukhari 443 & 160.'
    }
  },
  {
    id: 'shalat-baina-adzan',
    name: 'Shalat Between Adzan & Iqamah',
    scope: 'daily-mosque',
    cadenceBadge: 'Adzan → Iqamah Gap',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'During the waiting interval between adzan and iqamah (especially before Maghrib or Isya).',
    virtue:
      'Sahih al-Bukhari no. 627 and Sahih Muslim no. 838 report the Prophet ﷺ saying: "Between every two calls (adzan and iqamah) there is a prayer, for whoever wishes."',
    fiqhNote:
      "Because this waiting gap already sits inside mosque schedules, praying 2 light rakaat fits effortlessly before Maghrib or Isya. Personal du'a between adzan and iqamah is also a prime time not rejected.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ مَا بَيْنَ الْأَذَانِ وَالْإِقَامَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnata ma bainal-adzani wal-iqamati rak'ataini lillahi ta'ala (or Rawatib Qabliyah).",
      translation:
        'I intend to pray two rakaat of sunnah prayer between the adzan and iqamah for Allah the Almighty.'
    },
    howToSteps: [
      'Repeat after the muadzin quietly, then recite shalawat and the post-adzan du\'a.',
      'Stand and pray 2 concise rakaat calmly before the iqamah is called.',
      "Use the remaining minutes for sincere du'a (Tirmidzi 212: du'a between adzan and iqamah is not rejected)."
    ],
    doa: {
      title: 'Doa After Adzan (Before Standing)',
      arabic:
        'اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
      latin:
        "Allahumma rabba hadzihid-da'watit-tammah wash-shalatil-qa'imah, ati Muhammadanil-wasilata wal-fadhilah, wab-'atshu maqaman mahmudanil-ladzi wa'adtah.",
      translation:
        'O Allah, Lord of this perfect call and established prayer, grant Muhammad the highest rank and virtue, and raise him to the praised station that You promised him.',
      basis: 'Sahih al-Bukhari 614 (adzan du\'a); Sahih al-Bukhari 627 & Sahih Muslim 838.'
    }
  },
  {
    id: 'shalat-jenazah',
    name: 'Shalat Jenazah (Haramayn · Multiple Deceased)',
    scope: 'daily-mosque',
    cadenceBadge: 'Fardhu Kifayah · Haramayn',
    locationBadge: 'After Haramayn Fardhu',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: "4 Takbirs (standing, no ruku' or sujud)",
    bestTime:
      'Announced directly after obligatory prayers in Masjid an-Nabawi and Masjidil Haram (often multiple deceased).',
    virtue:
      'One qirat (mountain of Uhud) of reward for attending the funeral prayer, and two qirat for staying until burial (Sahih al-Bukhari no. 47 and no. 1325).',
    fiqhNote:
      "Supporting Dalil: QS. At-Taubah: 84 bars praying over hypocrites, establishing the standing communal duty over believers. Bukhari 47 & 1325 record the one/two qirat reward; Bukhari 1245 & Muslim 951 establish the 4-takbir format (prayer over Najasyi); Bukhari 1335 records Ibn Abbas reciting Al-Fatihah as Sunnah; Muslim 963a supplies 'Auf bin Malik's main du'a (adjusted to plural -hum); Sunan Abi Dawud 3201 supplies the community-wide du'a preserved in Imam an-Nawawi's Al-Adzkar. Classical Syafi'i references (Safinatun Najah, Al-Minhaj, Al-Majmu') ground the 7 pillars, raising hands on all 4 takbirs, quiet (sirr) recitation, child add-on, 4th-takbir closing du'a, and validity of adding the 2nd salam to the left after a Hanbali imam.",
    niat: {
      arabic: 'أُصَلِّي عَلَى مَنْ صَلَّى عَلَيْهِ الْإِمَامُ مَأْمُومًا فَرْضًا لِلَّهِ تَعَالَى',
      latin: "Ushalli 'ala man shalla 'alayhil imamu ma'muman fardhan lillahi ta'ala.",
      translation:
        'I intend to pray the funeral prayer over whomever the imam prays over as a follower (makmum), fulfilling a communal obligation for Allah the Almighty. (Hold inside your heart; spoken guide beforehand is optional.)'
    },
    howToSteps: [
      "First takbir and Al-Fatihah: Raise your hands to shoulder height, say Allahu Akbar, and hold the intention inside your heart as a follower (makmum). A spoken guide beforehand is optional: Ushalli 'ala man shalla 'alayhil imamu ma'muman fardhan lillahi ta'ala. Omit iftitah, recite quiet ta'awudz, then read Surah Al-Fatihah including the basmalah.",
      "Second takbir and shalawat: Raise your hands and say Allahu Akbar. Send blessings on the Prophet ﷺ. Allahumma shalli 'ala sayyidina Muhammad meets the minimum pillar, while the full Shalawat Ibrahimiyyah is complete.",
      "Third takbir and main dua: Raise your hands and say Allahu Akbar. Read the plural ('-hum') dua scripts below. Saying Allahummaghfir lahum alone satisfies the obligation when time is tight.",
      'Fourth takbir and closing dua: Raise your hands and say Allahu Akbar. Read the short closing dua before turning to salam.',
      "Salam: Imams in Masjid an-Nabawi and Masjidil Haram typically give one salam to the right. Complete your obligatory salam to the right (Assalamu'alaikum warahmatullahi wabarakatuh), then add the recommended second salam turning left."
    ],
    doa: {
      title: 'After 3rd Takbir: Main Dua (Plural "-hum")',
      arabic:
        'اللَّهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ، وَعَافِهِمْ وَاعْفُ عَنْهُمْ، وَأَكْرِمْ نُزُلَهُمْ، وَوَسِّعْ مُدْخَلَهُمْ، وَاغْسِلْهُمْ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِمْ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُمْ دَارًا خَيْرًا مِنْ دَارِهِمْ، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِمْ، وَزَوْجًا خَيْرًا مِنْ زَوْجِهِمْ، وَأَدْخِلْهُمُ الْجَنَّةَ، وَأَعِذْهُمْ مِنْ عَذَابِ الْقَبْرِ وَمِنْ عَذَابِ النَّارِ',
      latin:
        "Allahummaghfir lahum warhamhum, wa 'afihim wa'fu 'anhum, wa akrim nuzulahum, wa wassi' mudkhalahum, waghsilhum bil-ma'i wats-tsalji wal-barad, wa naqqihim minal-khathaya kama naqqaitats-tsaubal-abyadha minad-danas, wa abdilhum daran khairan min darihim, wa ahlan khairan min ahlihim, wa zaujan khairan min zaujihim, wa adkhilhumul-jannah, wa a'idzhum min 'adzabil-qabri wa min 'adzabin-nar.",
      translation:
        'Ask Allah to forgive them, show them mercy, grant safety, erase their slips, honor their arrival, and widen their graves. Ask Him to cleanse them completely as white cloth gets cleared of dirt, replace their earthly home, family, and spouse with finer blessings, welcome them into Paradise, and protect them from grave torment and Hellfire.',
      basis: "Sahih Muslim no. 963a (narrated by 'Auf bin Malik, adjusted to plural -hum)."
    },
    extraDoas: [
      {
        title: 'After 3rd Takbir: Optional Add-on',
        arabic:
          'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا، وَشَاهِدِنَا وَغَائِبِنَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ، اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُمْ وَلَا تُضِلَّنَا بَعْدَهُمْ',
        latin:
          "Allahummaghfir lihayyina wa mayyitina, wa shaghirina wa kabirina, wa dzakarina wa untsana, wa syahidina wa gha'ibina. Allahumma man ahyaitahu minna fa ahyihi 'alal Islam, wa man tawaffaitahu minna fatawaffahu 'alal iman. Allahumma la tahrimna ajrahum wa la tudhillana ba'dahum.",
        translation:
          'Seek pardon for everyone in the community, living or deceased, young or elderly, men or women, present or absent. Ask Allah to keep the living on Islam, take the dying upon faith, preserve our reward from this loss, and keep us guided afterward.',
        basis: "Sunan Abi Dawud no. 3201 (narrated by Abu Hurairah); Imam an-Nawawi's Al-Adzkar."
      },
      {
        title: 'After 3rd Takbir: Brief Add-on If Children (Atfal) Are Announced',
        arabic:
          'اللَّهُمَّ اجْعَلْهُمْ فَرَطًا وَذُخْرًا لِوَالِدَيْهِمْ، وَشُفَعَاءَ مُجَابِينَ، وَثَقِّلْ بِهِمْ مَوَازِينَ وَالِدَيْهِمْ',
        latin:
          "Allahummaj'alhum farathan wa dzukhran liwalidayhim, wa syufa'a'a mujabin, wa tsaqqil bihim mawazina walidayhim.",
        translation:
          "Ask Allah to make these children a forerunner and stored blessing for their parents, accepted intercessors, and extra weight on their parents' scales of good deeds.",
        basis: "Classical Syafi'i references (Imam an-Nawawi's Al-Minhaj & Al-Majmu')."
      },
      {
        title: 'After 4th Takbir: Closing Dua',
        arabic: 'اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُمْ وَلَا تَفْتِنَّا بَعْدَهُمْ وَاغْفِرْ لَنَا وَلَهُمْ',
        latin: "Allahumma la tahrimna ajrahum wa la taftinna ba'dahum waghfir lana wa lahum.",
        translation:
          'Ask Allah to preserve our reward, shield us from trials after their passing, and forgive us alongside them.',
        basis: "Classical Syafi'i references (Safinatun Najah & Imam an-Nawawi's Al-Majmu')."
      }
    ]
  },
  {
    id: 'shalat-isyraq',
    name: 'Shalat Isyraq / Syuruq',
    scope: 'daily-mosque',
    cadenceBadge: '15-20m After Sunrise',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime:
      'Roughly 15 to 20 minutes after sunrise (Syuruq) once you stayed in the mosque doing dzikir after Fajr in congregation.',
    virtue:
      'Grounded in HR. Tirmidzi no. 586 (graded hasan by at-Tirmidzi and al-Albani): whoever prays Fajr in congregation, sits remembering Allah until sunrise, then prays two rakaat receives the reward like a complete Hajj and Umrah.',
    fiqhNote:
      'Many scholars treat Shalat Isyraq as the opening stretch of Dhuha, which explains why some trackers combine them. Use the Syuruq marker in your Day Schedule to time the 15-20 minute buffer.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْإِشْرَاقِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-isyraqi rak'ataini lillahi ta'ala (or sunnatadh-dhuha).",
      translation: 'I intend to pray two rakaat of the Isyraq sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Pray Fajr in congregation, then stay seated calmly reciting morning dzikir or Qur\'an until sunrise.',
      'Wait approximately 15-20 minutes after Syuruq so the sun clears the prohibited sunrise window.',
      'Pray 2 calm rakaat (Surah Adh-Dhuha & Asy-Syarh, or Al-Kafirun & Al-Ikhlas).'
    ],
    doa: {
      title: 'Morning Gratitude Du\'a After Isyraq',
      arabic:
        'الْحَمْدُ لِلَّهِ الَّذِي جَعَلَ الْيَوْمَ عَافِيَةً وَجَاءَ بِالشَّمْسِ مِنْ مَطْلَعِهَا، اللَّهُمَّ ارْزُقْنِي خَيْرَ هَٰذَا الْيَوْمِ وَدَفْعَ شَرِّهِ',
      latin:
        "Alhamdulillahil-ladzi ja'alal-yauma 'afiyatan wa ja'a bisy-syamsi min mathla'iha. Allahummar-zuqni khaira hadzal-yaumi wa daf'a syarrih.",
      translation:
        'All praise is due to Allah who granted this day in well-being and brought the sun from its rising place. O Allah, grant me the good of this day and protect me from its harm.',
      basis: 'HR. Tirmidzi 586 (Isyraq virtue); classical morning reflection.'
    }
  },
  {
    id: 'shalat-dhuha',
    name: 'Shalat Dhuha',
    scope: 'daily-mosque',
    cadenceBadge: '2 to 12 Rakaat',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2, 4, 6, 8, up to 12 rakaat (sets of 2)',
    bestTime: 'After sunrise rises a spear-height (~15-20m post-Syuruq) until shortly before Dzuhur.',
    virtue:
      'Fulfils the daily charity owed by every joint of the body (Sahih Muslim 720). Ideal after hotel breakfast before midday rest or tour departure.',
    fiqhNote:
      "Praying 6 rakaat is completely fine, and Mazhab Syafi'i guides generally recognize up to 12 rakaat as the maximum.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الضُّحَى رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatadh-dhuha rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the Dhuha sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Wait about 15-20 minutes after sunrise (Syuruq) so you avoid the forbidden sunrise window.',
      'Pray in pairs of 2 rakaat (2, 4, 6, 8, 10, or 12 total). Recommended surahs: Asy-Syams or Al-Kafirun in rakaat 1; Adh-Dhuha or Al-Ikhlas in rakaat 2.',
      "Close with salam after each pair and read the Dhuha du'a."
    ],
    doa: {
      title: 'Doa Shalat Dhuha',
      arabic:
        'اللَّهُمَّ إِنَّ الضُّحَاءَ ضُحَاؤُكَ، وَالْبَهَاءَ بَهَاؤُكَ، وَالْجَمَالَ جَمَالُكَ، وَالْقُوَّةَ قُوَّتُكَ، وَالْقُدْرَةَ قُدْرَتُكَ، وَالْعِصْمَةَ عِصْمَتُكَ. اللَّهُمَّ إِنْ كَانَ رِزْقِي فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ مُعْسِرًا فَيَسِّرْهُ، وَإِنْ كَانَ حَرَامًا فَطَهِّرْهُ، وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ بِحَقِّ ضُحَائِكَ وَبَهَائِكَ وَجَمَالِكَ وَقُوَّتِكَ وَقُدْرَتِكَ آتِنِي مَا آتَيْتَ عِبَادَكَ الصَّالِحِينَ',
      latin:
        "Allahumma innadh-dhuha'a dhuha'uka, wal-baha'a baha'uka, wal-jamala jamaluka, wal-quwwata quwwatuka, wal-qudrata qudratuka, wal-'ishmata 'ishmatuka. Allahumma in kana rizqi fis-sama'i fa'anzilhu, wa in kana fil-ardhi fa'akhrijhu, wa in kana mu'siran fayassirhu, wa in kana haraman fathahhirhu, wa in kana ba'idan faqarribhu, bihaqqi dhuha'ika wa baha'ika wa jamalika wa quwwatika wa qudratika atini ma ataita 'ibadakash-shalihin.",
      translation:
        'O Allah, surely the morning light, splendor, beauty, strength, power, and protection are Yours. If my provision is in the sky, send it down; if in the earth, bring it forth; if difficult, make it easy; if unlawful, purify it; if distant, draw it near. By the truth of Your splendor and power, grant me what You grant Your righteous servants.',
      basis: "Classical Syafi'i & Indonesian scholars' du'a (well-known in kitab I'anatut Thalibin)."
    }
  },
  {
    id: 'shalat-tahajjud',
    name: 'Shalat Tahajjud',
    scope: 'daily-mosque',
    cadenceBadge: 'Night · After Sleep',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 to 11+ rakaat (in sets of 2)',
    bestTime: 'Last third of the night after sleeping briefly (approx. 02:30 - 04:30 AST before Fajr).',
    virtue:
      'Most virtuous prayer after the five obligatory prayers (Sahih Muslim 1163). In the Haramayn, protect your midday naps so you can wake calm and alert.',
    fiqhNote:
      "In Mazhab Syafi'i, Tahajjud requires sleeping first (even a short nap suffices). Night prayer performed before sleeping falls under general Qiyamul Lail or Sunnah Mutlaq — a helpful distinction for late sleepers and night workers.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatat-tahajjudi rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of Tahajjud sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      "Sleep first (even a short nap satisfies the Syafi'i condition for Tahajjud), then wake in the last third of the night.",
      'Perform wudhu cleanly and begin with 2 light opening rakaat.',
      "Pray in sets of 2 rakaat with salam after each pair; lengthen qiyam, ruku', and sujud comfortably.",
      'Close the night prayer with odd rakaat of Witir (if not already prayed after Isya).'
    ],
    doa: {
      title: "Doa Shalat Tahajjud (Prophetic Du'a)",
      arabic:
        'اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ',
      latin:
        "Allahumma lakal-hamdu anta qayyimus-samawati wal-ardhi wa man fihinna, wa lakal-hamdu anta nurus-samawati wal-ardhi wa man fihinna, wa lakal-hamdu antal-haqqu wa wa'dukal-haqqu wa liqa'uka haqq. Allahumma laka aslamtu, wa bika amantu, wa 'alaika tawakkaltu, faghfir li ma qaddamtu wa ma akhkhartu wa ma asrartu wa ma a'lantu.",
      translation:
        'O Allah, all praise is Yours; You are the Sustainer and Light of the heavens and earth and all within them. You are the Truth, Your promise is true, and meeting You is true. To You I submit, in You I believe, and upon You I rely. Forgive my past and future sins, both hidden and open.',
      basis: 'Sahih Bukhari 1120; Sahih Muslim 769 (concise excerpt).'
    }
  },
  {
    id: 'shalat-witir',
    name: 'Shalat Witir',
    scope: 'daily-mosque',
    cadenceBadge: "1 to 11 Rakaat · Mu'akkadah",
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '1, 3, 5, 7, 9, or 11 rakaat (odd total)',
    bestTime: 'After Isya until Fajr. Close your night prayers with Witir (after Tahajjud if waking up).',
    virtue:
      'Strongly emphasized Sunnah Mu\'akkadah: "Make Witir the last of your night prayers" (Bukhari 998, Muslim 751).',
    fiqhNote:
      "Mazhab Syafi'i allows up to 11 rakaat of Witir (1, 3, 5, 7, 9, or 11) per Nihayatul Muhtaj (II/112), Sahih al-Bukhari no. 1147, and Sahih Muslim no. 738. For anyone unsure they will wake up late, praying Witir before bed follows Sahih Muslim no. 755 and protects consistency.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-witri rak'atan lillahi ta'ala (or rak'ataini + rak'atan for 3+ rakaat).",
      translation: 'I intend to pray one rakaat of Witir sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      "For 3 rakaat (most practiced in Mazhab Syafi'i): pray 2 rakaat with salam, then 1 final rakaat with salam (same pairs + 1 pattern for 5, 7, 9, or 11).",
      "Recommended surahs for final 3: Al-A'la (1), Al-Kafirun (2), Al-Ikhlas + Al-Falaq + An-Nas (3).",
      'After salam, recite Subhanal-Malikil-Quddus 3 times (lengthening the third).'
    ],
    doa: {
      title: "Dzikir & Du'a After Witir",
      arabic:
        'سُبْحَانَ الْمَلِكِ الْقُدُّوسِ (3x)، اللَّهُمَّ إِنَّا نَسْأَلُكَ إِيمَانًا دَائِمًا، وَقَلْبًا خَاشِعًا، وَعِلْمًا نَافِعًا، وَيَقِينًا صَادِقًا',
      latin:
        "Subhanal-malikil-quddus (3x). Allahumma inna nas'aluka imanan da'iman, wa qalban khasyi'an, wa 'ilman nafi'an, wa yaqinan shadiqan.",
      translation:
        'Glory be to the Sovereign, the Most Holy (3x). O Allah, we ask You for lasting faith, a humble heart, beneficial knowledge, and true certainty.',
      basis: "Sunan an-Nasa'i 1732 & Abi Dawud 1430 (dzikir); Nihayatul Muhtaj II/112; Muslim 755."
    }
  },

  // ============================================================
  // GROUP 3: OCCASIONAL & SITUATIONAL (6 cards)
  // ============================================================
  {
    id: 'shalat-awwabin',
    name: 'Shalat Awwabin',
    scope: 'occasional',
    cadenceBadge: 'Maghrib → Isya',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: "6 rakaat (up to 20 in Syafi'i references; sets of 2)",
    bestTime: "Between Maghrib (after Ba'diyah) and Isya.",
    virtue:
      'Reviving the blessed interval between Maghrib and Isya with voluntary prayer and remembrance.',
    fiqhNote:
      "Commonly practiced in Indonesia in 6 rakaat (and up to 20 in Syafi'i references). Note that Sahih Muslim uses the label Shalatul Awwabin for mid-morning Dhuha. Specific narrations fixing 6 rakaat after Maghrib (HR. Tirmidzi no. 435, Ibn Majah no. 1167) or 20 rakaat carry weak chains (dha'if to dha'if jiddan). Syafi'i scholars still permit praying voluntarily between Maghrib and Isya under fadhail al-a'mal.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْأَوَّابِينَ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-awwabina rak'ataini lillahi ta'ala (or sunnah mutlaq).",
      translation: 'I intend to pray two rakaat of the Awwabin sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      "Complete Maghrib fardhu and its 2-rakaat Ba'diyah prayer first.",
      'Pray in pairs of 2 rakaat (2, 4, or 6 rakaat) with calm recitation before Isya enters.',
      'Close with istighfar and personal du\'a seeking steadfastness.'
    ],
    doa: {
      title: 'Personal Supplication After Maghrib-Isya Prayer',
      arabic:
        'اللَّهُمَّ إِنِّي أَسْتَوْدِعُكَ إِيمَانِي فِي حَيَاتِي وَعِنْدَ مَمَاتِي وَبَعْدَ مَمَاتِي، فَاحْفَظْهُ عَلَيَّ يَا أَرْحَمَ الرَّاحِمِينَ',
      latin:
        "Allahumma inni astaudi'uka imani fi hayati wa 'inda mamati wa ba'da mamati, fahfazhhu 'alayya ya arhamar-rahimin.",
      translation:
        'O Allah, I entrust my faith to You in my life, at my death, and after my death; guard it for me, O Most Merciful.',
      basis: "Traditional Syafi'i fadhail al-a'mal practice; note Tirmidzi 435 & Ibn Majah 1167 grading above."
    }
  },
  {
    id: 'shalat-mutlaq',
    name: 'Shalat Sunnah Mutlaq',
    scope: 'occasional',
    cadenceBadge: 'Outside 5 Prohibited Times',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: 'Any even number (sets of 2)',
    bestTime: 'Anytime outside the 5 prohibited windows (especially inside Masjidil Haram & Nabawi).',
    virtue:
      'Unrestricted voluntary prayer bringing closeness to Allah with no fixed count or occasion.',
    fiqhNote:
      "Per Kasyifatus Saja by Syekh Nawawi al-Bantani, avoid unrestricted Sunnah Mutlaq during the 5 prohibited times: (1) after Subuh until sunrise, (2) sunrise until a spear's height (~15-20m), (3) istiwa (solar zenith right before Dzuhur, except Friday), (4) after Ashar until sunset, and (5) sunset until nightfall. In Mazhab Syafi'i, cause-based prayers (Tahiyyatul Masjid, Sunnah Wudhu, Ba'da Tawaf) remain permitted even during those windows.",
    niat: {
      arabic: 'أُصَلِّي سُنَّةً رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatan rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of voluntary sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Check that you are outside the 5 prohibited times listed in the Fiqh note above.',
      'Pray in sets of 2 rakaat with salam after each pair — you may pray as many sets as you comfortably wish.',
      "Lengthen sujud with sincere personal du'a and du'a titipan."
    ],
    doa: {
      title: 'General Supplication After Voluntary Prayer',
      arabic:
        'اللَّهُمَّ اغْفِرْ لِي ذُنُوبِي وَخَطَايَايَ كُلَّهَا، اللَّهُمَّ انْعَشْنِي وَاجْبُرْنِي وَاهْدِنِي لِصَالِحِ الْأَعْمَالِ وَالْأَخْلَاقِ',
      latin:
        "Allahummaghfir li dzunubi wa khathayaya kullaha. Allahumman-'asyani wajburni wahdini lishalihil-a'mali wal-akhlaq.",
      translation:
        'O Allah, forgive all of my sins and mistakes. O Allah, uplift me, mend my brokenness, and guide me to righteous deeds and character.',
      basis: "Kasyifatus Saja (Syekh Nawawi al-Bantani); Sahih Muslim 482 / Musnad Ahmad."
    }
  },
  {
    id: 'shalat-istikharah',
    name: 'Shalat Istikharah',
    scope: 'occasional',
    cadenceBadge: 'Weighing a Decision',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'When weighing any permissible life decision, outside prohibited prayer times.',
    virtue:
      'Taught directly by Rasulullah SAW as thoroughly as a surah of the Qur\'an (Sahih al-Bukhari no. 1162).',
    fiqhNote:
      'Its hadith footing (Sahih al-Bukhari 1162) is stronger than many situational prayers. Do not wait strictly for a dream — look for calm clarity, sound counsel (musyawarah), and how Allah opens or closes practical doors.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْاِسْتِخَارَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-istikharati rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the Istikharah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Pray 2 non-obligatory rakaat calmly (Al-Kafirun in rakaat 1, Al-Ikhlas in rakaat 2 are recommended).',
      "After salam, praise Allah, send shalawat upon the Prophet ﷺ, and recite the Istikharah du'a below while bringing your specific matter to mind.",
      'Take practical steps and consult trusted people while trusting Allah\'s decree.'
    ],
    doa: {
      title: "Doa Istikharah (Prophetic Wording)",
      arabic:
        'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ وَتَعْلَمُ وَلَا أَعْلَمُ وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ',
      latin:
        "Allahumma inni astakhiruka bi'ilmika wa astaqdiruka biqudratika wa as'aluka min fadhlikal-'azhim, fa'innaka taqdiru wa la aqdiru wa ta'lamu wa la a'lamu wa anta 'allamul-ghuyub. Allahumma in kunta ta'lamu anna hadzal-amra khairun li fi dini wa ma'asyi wa 'aqibati amri faqdurhu li wa yassirhu li tsumma barik li fih. Wa in kunta ta'lamu anna hadzal-amra syarrun li fi dini wa ma'asyi wa 'aqibati amri fashrifhu 'anni washrifni 'anhu waqdur liyal-khaira haitsu kana tsumma ardhini bih.",
      translation:
        'O Allah, I seek Your guidance through Your knowledge and strength through Your power, and ask of Your immense bounty. If You know this matter is good for my faith, livelihood, and final outcome, decree it for me, make it easy, and bless me in it. If You know it is bad for my faith, livelihood, and outcome, turn it away from me and me from it, decree good for me wherever it is, and make me content with it.',
      basis: 'Sahih al-Bukhari no. 1162.'
    }
  },
  {
    id: 'shalat-hajat',
    name: 'Shalat Hajat',
    scope: 'occasional',
    cadenceBadge: 'Specific Need',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Anytime outside prohibited prayer times when asking Allah for a specific need.',
    virtue:
      'Turning directly to Allah with two humble voluntary rakaat and sincere personal supplication when facing a pressing need (QS Al-Baqarah: 45).',
    fiqhNote:
      'The classic narration detailing its special wording (HR. Tirmidzi no. 479) is graded gharib and very weak by many hadith critics. However, praying two ordinary voluntary rakaat followed by praising Allah, shalawat, and personal du\'a remains completely valid.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْحَاجَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatal-hajati rak'ataini lillahi ta'ala (or sunnah mutlaq).",
      translation: 'I intend to pray two rakaat of voluntary prayer for a need for Allah the Almighty.'
    },
    howToSteps: [
      'Perform wudhu calmly and pray 2 focused rakaat.',
      'After salam, begin by praising Allah (Alhamdulillah) and sending shalawat upon the Prophet ﷺ.',
      'Raise your hands and ask Allah directly for your specific lawful need in your own language or Arabic.'
    ],
    doa: {
      title: 'Opening Praise & Need Supplication',
      arabic:
        'لَا إِلَهَ إِلَّا اللَّهُ الْحَلِيمُ الْكَرِيمُ، سُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ الْعَظِيمِ، الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      latin:
        "La ilaha illallahul-halimul-karim, subhanallahi rabbil-'arsyil-'azhim, alhamdulillahi rabbil-'alamin. (Follow with your personal need.)",
      translation:
        'There is no god worthy of worship except Allah, the Forbearing, the Generous. Glory be to Allah, Lord of the Mighty Throne. All praise is to Allah, Lord of the worlds.',
      basis: 'HR. Tirmidzi 479 (note chain grading above); QS Al-Baqarah: 45.'
    }
  },
  {
    id: 'shalat-taubah',
    name: 'Shalat Taubah',
    scope: 'occasional',
    cadenceBadge: 'Repentance',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Promptly after realizing a sin or before sacred rites (outside prohibited times).',
    virtue:
      '"No servant commits a sin, purifies himself, prays two rakaat, and seeks Allah\'s forgiveness except that Allah forgives him" (Abu Dawud 1521, Tirmidzi 406).',
    fiqhNote:
      'Scholars debate the grading of HR. Abu Dawud no. 1521 and Tirmidzi no. 406 (graded sahih by al-Albani), while QS. Ali Imran: 135 backs seeking forgiveness promptly. Praying two rakaat carries weight only alongside taubatan nasuha: (1) stopping the sin, (2) feeling sincere regret, (3) resolving never to return, and (4) settling rights owed to others.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatat-taubati rak'ataini lillahi ta'ala.",
      translation: 'I intend to pray two rakaat of the repentance sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Meet the conditions of taubatan nasuha: stop the sin, feel sincere regret, resolve to quit, and settle any human rights owed.',
      'Perform wudhu calmly and pray 2 rakaat slowly with humility.',
      'After salam, increase istighfar and recite Sayyidul Istighfar with full presence of heart.'
    ],
    doa: {
      title: 'Sayyidul Istighfar (Chief Prayer of Forgiveness)',
      arabic:
        'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      latin:
        "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastatha'tu, a'udzu bika min syarri ma shana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidzanbi faghfir li fa'innahu la yaghfirudz-dzunuba illa anta.",
      translation:
        'O Allah, You are my Lord; there is no god worthy of worship except You. You created me and I am Your servant, upholding Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me and I acknowledge my sins, so forgive me, for none forgives sins except You.',
      basis: 'Sahih Bukhari 6306; QS Ali Imran: 135; Abu Dawud 1521.'
    }
  },
  {
    id: 'shalat-tasbih',
    name: 'Shalat Tasbih',
    scope: 'occasional',
    cadenceBadge: 'Weekly / Monthly / Lifetime',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '4 rakaat (300 tasbih total, 75 per rakaat)',
    bestTime: 'Weekly, monthly, yearly, or once in a lifetime (outside prohibited times; 2+2 salam at night).',
    virtue:
      'Reported from Ibn Abbas (RA) to seek forgiveness of major and minor sins (HR. Abu Dawud 1297-1298, Ibn Majah, Tirmidzi 481).',
    fiqhNote:
      'Hadith critics debate its chain (HR. Abu Dawud no. 1298 and Ibn Majah). Imam an-Nawawi recorded that disagreement in Al-Adzkar (p. 166) and still accepted it as recommended. Because the narration sets a flexible cadence (daily if able, weekly, monthly, yearly, or once in a lifetime), placing it in a weekly or monthly slot prevents daily fatigue.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ التَّسْبِيحِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: "Ushalli sunnatat-tasbihi rak'ataini lillahi ta'ala (for 2+2 sets; or arba'a raka'atin for 4).",
      translation: 'I intend to pray two rakaat of Shalat Tasbih for Allah the Almighty.'
    },
    howToSteps: [
      'Recite this tasbih 75 times in EACH rakaat (75 x 4 = 300 total): "Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar."',
      '1) Standing after Al-Fatihah & surah: 15x tasbih.',
      "2) Ruku' after regular ruku' dzikir: 10x tasbih.",
      "3) I'tidal after Rabbana lakal-hamd: 10x tasbih.",
      '4) First sujud after regular sujud dzikir: 10x tasbih.',
      '5) Sitting between two sujud after regular dzikir: 10x tasbih.',
      '6) Second sujud after regular sujud dzikir: 10x tasbih.',
      '7) Sitting briefly (istirahat) before standing up (or after tasyahhud before salam): 10x tasbih. (15+10+10+10+10+10+10 = 75x.)'
    ],
    doa: {
      title: 'Doa After Shalat Tasbih',
      arabic:
        'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ. اللَّهُمَّ إِنِّي أَسْأَلُكَ تَوْفِيقَ أَهْلِ الْهُدَىٰ، وَأَعْمَالَ أَهْلِ الْيَقِينِ، وَمُنَاصَحَةَ أَهْلِ التَّوْبَةِ، وَعَزْمَ أَهْلِ الصَّبْرِ، وَوَجَلَ أَهْلِ الْخَشْيَةِ، وَطَلَبَ أَهْلِ الرَّغْبَةِ',
      latin:
        "Allahumma inni as'aluka tawfiqa ahlil-huda, wa a'mala ahlil-yaqin, wa munashahata ahlit-taubah, wa 'azma ahlish-shabri, wa wajala ahlil-khasyyah, wa thalaba ahlir-raghbah.",
      translation:
        'O Allah, I ask You for the success of the guided, the deeds of the certain, the sincerity of the repentant, the resolve of the patient, the awe of the God-fearing, and the longing of the hopeful.',
      basis: "HR. Abu Dawud 1297-1298; Imam an-Nawawi's Al-Adzkar p. 166."
    }
  }
];
