import type { ShalatSunnahGuide } from '../types';

export const SHALAT_SUNNAH_GUIDES: ShalatSunnahGuide[] = [
  {
    id: 'shalat-safar',
    name: 'Shalat Sunnah Safar',
    scope: 'location',
    locationBadge: 'Before Travel',
    days: [0, 1, 8],
    rakaat: '2 rakaat',
    bestTime: 'At home or transit hotel right before departing for the airport or return trip.',
    virtue:
      'Entrusting family, belongings, and safe passage to Allah before setting out on a journey (Imam an-Nawawi, Al-Adzkar).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ السَّفَرِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatas-safari rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of the travel sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Perform wudhu cleanly before leaving your home or hotel.',
      'Pray 2 rakaat calmly: after Al-Fatihah, recite Surah Al-Kafirun in rakaat 1 and Surah Al-Ikhlas in rakaat 2.',
      'Close with salam, then recite Ayat al-Kursi and Surah Al-Quraisy for safety in transit.',
      'Follow with the travel du\'a before stepping out the door.'
    ],
    doa: {
      title: 'Doa Safar (Journey Protection)',
      arabic:
        'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ',
      latin:
        'Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun. Allahumma inna nas\'aluka fi safarina hadzal-birra wat-taqwa wa minal-\'amali ma tardha. Allahumma hawwin \'alaina safarana hadza watwi \'anna bu\'dah.',
      translation:
        'Glory be to Him who has subjected this to us, though we were unable to do so, and to our Lord we will return. O Allah, we ask You on this journey for righteousness, piety, and deeds that please You. O Allah, ease our journey and shorten its distance for us.',
      basis: 'Sahih Muslim 1342; QS Az-Zukhruf: 13-14.'
    }
  },
  {
    id: 'shalat-tahiyyatul-masjid',
    name: 'Shalat Tahiyyatul Masjid',
    scope: 'location',
    locationBadge: 'Every Mosque Entry',
    days: [2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Upon entering any mosque (Nabawi, Quba, Qiblatain, Haram) before sitting down.',
    virtue:
      'Honoring the house of Allah: "If one of you enters a mosque, let him pray two rakaat before he sits" (Bukhari 444, Muslim 714).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ تَحِيَّةِ الْمَسْجِدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnata tahiyyatil-masjidi rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat greeting the mosque for Allah the Almighty.'
    },
    howToSteps: [
      'Step in with your right foot and recite the mosque-entry du\'a.',
      'Remain standing until you reach an open spot, then pray 2 rakaat before sitting.',
      'Recite Surah Al-Kafirun (rakaat 1) and Surah Al-Ikhlas (rakaat 2), or any short surah.',
      'Note: At Masjidil Haram, if you enter intending Tawaf and are physically able, Tawaf serves as your Tahiyyatul Masjid. Tahiyyatul Masjid can also be combined in niat with Rawatib Qabliyah or Sunnah Quba.'
    ],
    doa: {
      title: 'Dzikir & Du\'a After Tahiyyatul Masjid',
      arabic:
        'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ. اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ وَاغْفِرْ لِي ذُنُوبِي',
      latin:
        'Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar. Allahummaf-tah li abwaba rahmatika waghfir li dzunubi.',
      translation:
        'Glory be to Allah, praise be to Allah, there is no god worthy of worship except Allah, and Allah is the Greatest. O Allah, open for me the doors of Your mercy and forgive my sins.',
      basis: 'Sahih Muslim 713 (entry du\'a); standard Baqiyat ash-Shalihat.'
    }
  },
  {
    id: 'shalat-raudhah',
    name: 'Shalat Sunnah in Raudhah',
    scope: 'location',
    locationBadge: 'Raudhah, Nabawi',
    days: [2, 3],
    rakaat: '2 rakaat (or more if space permits)',
    bestTime: 'During your confirmed Nusuk permit window at Masjid an-Nabawi.',
    virtue:
      'Rasulullah SAW said: "What is between my house and my pulpit is a garden (Raudhah) from the gardens of Paradise" (Bukhari 1196, Muslim 1391).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الرَّوْضَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatar-raudhati rak\'ataini lillahi ta\'ala (or Sunnah Mutlaq / Tahiyyatul Masjid).',
      translation: 'I intend to pray two rakaat of sunnah prayer in the Raudhah for Allah the Almighty.'
    },
    howToSteps: [
      'Arrive early with your Nusuk QR permit and calm your heart while queueing.',
      'Step onto the green carpet gently without pushing fellow pilgrims.',
      'Pray 2 rakaat of Tahiyyatul Masjid or Sunnah Mutlaq (any short surahs you know calmly).',
      'Immediately ask for your main life du\'a and family du\'a titipan in sujud or after salam, then make space for others when marshals signal.'
    ],
    doa: {
      title: 'Comprehensive Du\'a in Raudhah (Jawami\' ad-Du\'a)',
      arabic:
        'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ وَالتُّقَىٰ وَالْعَفَافَ وَالْغِنَىٰ',
      latin:
        'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina \'adzaban-nar. Allahumma inni as\'alukal-huda wat-tuqa wal-\'afafa wal-ghina.',
      translation:
        'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the torment of the Fire. O Allah, I ask You for guidance, piety, chastity, and contentment.',
      basis: 'QS 2:201; Sahih Muslim 2721.'
    }
  },
  {
    id: 'shalat-quba',
    name: 'Shalat Sunnah Masjid Quba',
    scope: 'location',
    locationBadge: 'Masjid Quba',
    days: [3],
    rakaat: '2 rakaat',
    bestTime: 'Morning City Tour on Tue Dec 22 (leave hotel already in wudhu).',
    virtue:
      '"Whoever purifies himself at home, then comes to Masjid Quba and prays one prayer there, has a reward like that of an Umrah" (Ibn Majah 1412, Tirmidzi 324).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ مَسْجِدِ قُبَاءَ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnata masjidi quba\'a rak\'ataini lillahi ta\'ala (may combine with Tahiyyatul Masjid).',
      translation: 'I intend to pray two rakaat of sunnah prayer in Masjid Quba for Allah the Almighty.'
    },
    howToSteps: [
      'Perform wudhu carefully at your Madinah hotel before boarding the tour bus.',
      'Maintain wudhu on the way; if it breaks, renew it at Masjid Quba\'s ablution area.',
      'Enter right foot first and pray 2 rakaat calmly (Surah Al-Kafirun & Al-Ikhlas are recommended).',
      'Make brief gratitude du\'a asking for accepted Umrah and steadfastness.'
    ],
    doa: {
      title: 'Doa After Shalat at Masjid Quba',
      arabic:
        'اللَّهُمَّ تَقَبَّلْ مِنِّي صَلَاتِي وَاجْعَلْهَا كَأَجْرِ عُمْرَةٍ مَقْبُولَةٍ، اللَّهُمَّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَبَارِكْ لَنَا فِي زِيَارَتِنَا وَعُمْرَتِنَا',
      latin:
        'Allahumma taqabbal minni shalati waj\'alha ka\'ajri \'umratin maqbulah. Allahummaj-\'al hadzal-balada aminan wa barik lana fi ziyaratina wa \'umratina.',
      translation:
        'O Allah, accept my prayer and grant it the reward of an accepted Umrah. O Allah, keep this city safe and bless our visit and our Umrah.',
      basis: 'Recommended personal du\'a inspired by Ibn Majah 1412 and QS 14:35.'
    }
  },
  {
    id: 'shalat-ihram',
    name: 'Shalat Sunnah Ihram',
    scope: 'location',
    locationBadge: 'Miqat Bir Ali & Ji\'ronah',
    days: [4, 7],
    rakaat: '2 rakaat',
    bestTime: 'At the Miqat mosque right before speaking Niat Umrah (unless joining a fardhu prayer).',
    virtue:
      'Sunnah preceding Ihram at the Miqat as practiced by Rasulullah SAW at Dzul Hulaifah and Ji\'ronah (Bukhari 1534).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْإِحْرَامِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatal-ihrami rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of the Ihram sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Complete ghusl, trim nails, and wear clean unscented Ihram garments before arriving at Miqat.',
      'Pray 2 rakaat at Masjid Bir Ali (Dec 23) or Masjid Ji\'ronah (Dec 26). Recite Al-Kafirun in rakaat 1 and Al-Ikhlas in rakaat 2.',
      'If a fardhu prayer is in progress or time is very tight (Bir Ali -> train window), the fardhu prayer suffices in place of Sunnah Ihram.',
      'Immediately after salam (before leaving the Miqat boundary), speak Niat Umrah and recite Talbiyah.'
    ],
    doa: {
      title: 'Doa After Sunnah Ihram (Entering Umrah)',
      arabic:
        'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي، اللَّهُمَّ إِنِّي أُحَرِّمُ نَفْسِي مِنَ النِّسَاءِ وَالطِّيبِ وَمَا نَهَيْتَ عَنْهُ فِي الْإِحْرَامِ',
      latin:
        'Allahumma inni uridul-\'umrata fayassirha li wa taqabbalha minni. (Then recite Niat Umrah & Talbiyah.)',
      translation:
        'O Allah, I intend to perform Umrah, so make it easy for me and accept it from me.',
      basis: 'Classical Mazhab Syafi\'i phrasing (Al-Adzkar / Manasik guide).'
    }
  },
  {
    id: 'shalat-tawaf',
    name: 'Shalat Sunnah Ba\'da Tawaf',
    scope: 'location',
    locationBadge: 'Maqam Ibrahim / Haram',
    days: [4, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Immediately after completing 7 laps of Tawaf (before drinking Zamzam & Sa\'i).',
    virtue:
      'Commanded by QS 2:125: "Take the standing place of Ibrahim as a place of prayer." Valid anywhere in Masjidil Haram if behind Maqam Ibrahim is crowded.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الطَّوَافِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatat-tawafi rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of the post-Tawaf sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'After lap 7, move calmly behind Maqam Ibrahim without blocking the Tawaf flow (or anywhere open inside Masjidil Haram).',
      'Recite Surah Al-Kafirun in rakaat 1 and Surah Al-Ikhlas in rakaat 2 (Sahih Muslim 1218).',
      'Keep both rakaat concise and focused; avoid crowding behind the shrine.',
      'Make du\'a after salam, then drink Zamzam facing the Ka\'bah before starting Sa\'i.'
    ],
    doa: {
      title: 'Doa After 2 Rakaat Tawaf',
      arabic:
        'اللَّهُمَّ إِنَّكَ تَعْلَمُ سِرِّي وَعَلَانِيَتِي فَاقْبَلْ مَعْذِرَتِي، وَتَعْلَمُ حَاجَتِي فَأَعْطِنِي سُؤْلِي، وَتَعْلَمُ مَا فِي نَفْسِي فَاغْفِرْ لِي ذُنُوبِي',
      latin:
        'Allahumma innaka ta\'lamu sirri wa \'alaniyati faqbal ma\'dzirati, wa ta\'lamu hajati fa\'a\'tini su\'li, wa ta\'lamu ma fi nafsi faghfir li dzunubi.',
      translation:
        'O Allah, You know my secret and open deeds, so accept my plea for forgiveness. You know my needs, so grant what I ask. You know what is in my soul, so forgive my sins.',
      basis: 'Traditional Haramayn post-Tawaf supplication (Imam an-Nawawi notes personal du\'a is open).'
    }
  },
  {
    id: 'shalat-tahajjud',
    name: 'Shalat Tahajjud',
    scope: 'general',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 to 11+ rakaat (in sets of 2)',
    bestTime: 'Last third of the night after sleeping briefly (approx. 02:30 - 04:00 AST before Fajr).',
    virtue:
      'Most virtuous prayer after the five obligatory prayers (Sahih Muslim 1163). In the Haramayn, protect your midday naps so you can wake calm and alert.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatat-tahajjudi rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of Tahajjud sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Sleep first (even a short nap satisfies the Syafi\'i condition for Tahajjud), then wake in the last third of the night.',
      'Perform wudhu cleanly and begin with 2 light opening rakaat.',
      'Pray in sets of 2 rakaat with salam after each pair; lengthen qiyam, ruku\', and sujud comfortably.',
      'Close the night prayer with 1 or 3 rakaat of Witir (if not already prayed after Isya).'
    ],
    doa: {
      title: 'Doa Shalat Tahajjud (Prophetic Du\'a)',
      arabic:
        'اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ',
      latin:
        'Allahumma lakal-hamdu anta qayyimus-samawati wal-ardhi wa man fihinna, wa lakal-hamdu anta nurus-samawati wal-ardhi wa man fihinna, wa lakal-hamdu antal-haqqu wa wa\'dukal-haqqu wa liqa\'uka haqq. Allahumma laka aslamtu, wa bika amantu, wa \'alaika tawakkaltu, faghfir li ma qaddamtu wa ma akhkhartu wa ma asrartu wa ma a\'lantu.',
      translation:
        'O Allah, all praise is Yours; You are the Sustainer and Light of the heavens and earth and all within them. You are the Truth, Your promise is true, and meeting You is true. To You I submit, in You I believe, and upon You I rely. Forgive my past and future sins, both hidden and open.',
      basis: 'Sahih Bukhari 1120; Sahih Muslim 769 (concise excerpt).'
    }
  },
  {
    id: 'shalat-dhuha',
    name: 'Shalat Dhuha',
    scope: 'general',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2, 4, or 8 rakaat (in sets of 2)',
    bestTime: 'After sunrise rises a spear-height until shortly before Dzuhur (approx. 07:30 - 11:00 AST).',
    virtue:
      'Fulfils the daily charity owed by every joint of the body (Sahih Muslim 720). Ideal after hotel breakfast before midday rest or tour departure.',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الضُّحَى رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatadh-dhuha rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of the Dhuha sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Wait about 15-20 minutes after sunrise (Syuruq) so you avoid the forbidden sunrise window.',
      'Pray in pairs of 2 rakaat. Recommended surahs: Asy-Syams or Al-Kafirun in rakaat 1; Adh-Dhuha or Al-Ikhlas in rakaat 2.',
      'Close with salam after each pair and read the Dhuha du\'a.'
    ],
    doa: {
      title: 'Doa Shalat Dhuha',
      arabic:
        'اللَّهُمَّ إِنَّ الضُّحَاءَ ضُحَاؤُكَ، وَالْبَهَاءَ بَهَاؤُكَ، وَالْجَمَالَ جَمَالُكَ، وَالْقُوَّةَ قُوَّتُكَ، وَالْقُدْرَةَ قُدْرَتُكَ، وَالْعِصْمَةَ عِصْمَتُكَ. اللَّهُمَّ إِنْ كَانَ رِزْقِي فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ مُعْسِرًا فَيَسِّرْهُ، وَإِنْ كَانَ حَرَامًا فَطَهِّرْهُ، وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ بِحَقِّ ضُحَائِكَ وَبَهَائِكَ وَجَمَالِكَ وَقُوَّتِكَ وَقُدْرَتِكَ آتِنِي مَا آتَيْتَ عِبَادَكَ الصَّالِحِينَ',
      latin:
        'Allahumma innadh-dhuha\'a dhuha\'uka, wal-baha\'a baha\'uka, wal-jamala jamaluka, wal-quwwata quwwatuka, wal-qudrata qudratuka, wal-\'ishmata \'ishmatuka. Allahumma in kana rizqi fis-sama\'i fa\'anzilhu, wa in kana fil-ardhi fa\'akhrijhu, wa in kana mu\'siran fayassirhu, wa in kana haraman fathahhirhu, wa in kana ba\'idan faqarribhu, bihaqqi dhuha\'ika wa baha\'ika wa jamalika wa quwwatika wa qudratika atini ma ataita \'ibadakash-shalihin.',
      translation:
        'O Allah, surely the morning light, splendor, beauty, strength, power, and protection are Yours. If my provision is in the sky, send it down; if in the earth, bring it forth; if difficult, make it easy; if unlawful, purify it; if distant, draw it near. By the truth of Your splendor and power, grant me what You grant Your righteous servants.',
      basis: 'Classical Syafi\'i & Indonesian scholars\' du\'a (well-known in kitab I\'anatut Thalibin).'
    }
  },
  {
    id: 'shalat-taubah',
    name: 'Shalat Taubah',
    scope: 'general',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '2 rakaat',
    bestTime: 'Anytime outside forbidden prayer times (especially before Umrah, inside Haramayn, or at night).',
    virtue:
      'Seeking sincere forgiveness before or after mistakes: "No servant commits a sin, purifies himself, prays two rakaat, and seeks Allah\'s forgiveness except that Allah forgives him" (Abu Dawud 1521, Tirmidzi 406).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatat-taubati rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of the repentance sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'Bring sincere remorse (nadam) and firm resolve not to repeat past wrongs.',
      'Perform wudhu calmly and pray 2 rakaat slowly with humility.',
      'After salam, increase istighfar (e.g., 70x or 100x) and recite Sayyidul Istighfar with full presence of heart.'
    ],
    doa: {
      title: 'Sayyidul Istighfar (Chief Prayer of Forgiveness)',
      arabic:
        'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      latin:
        'Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana \'abduka, wa ana \'ala \'ahdika wa wa\'dika mastatha\'tu, a\'udzu bika min syarri ma shana\'tu, abu\'u laka bini\'matika \'alayya, wa abu\'u bidzanbi faghfir li fa\'innahu la yaghfirudz-dzunuba illa anta.',
      translation:
        'O Allah, You are my Lord; there is no god worthy of worship except You. You created me and I am Your servant, upholding Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me and I acknowledge my sins, so forgive me, for none forgives sins except You.',
      basis: 'Sahih Bukhari 6306.'
    }
  },
  {
    id: 'shalat-tasbih',
    name: 'Shalat Tasbih',
    scope: 'general',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '4 rakaat (300 tasbih total, 75 per rakaat)',
    bestTime: 'Anytime outside forbidden times (at night, pray 2+2 salam; by day, 4 salam or 2+2).',
    virtue:
      'Reported from Ibn Abbas (RA) as taught by Rasulullah SAW to Abbas (RA) to seek forgiveness of major and minor sins (Abu Dawud 1297, Tirmidzi 481; graded hasan by several Syafi\'i & hadith scholars).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ التَّسْبِيحِ رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatat-tasbihi rak\'ataini lillahi ta\'ala (for 2+2 sets; or arba\'a raka\'atin for 4 rakaat).',
      translation: 'I intend to pray two rakaat of Shalat Tasbih for Allah the Almighty.'
    },
    howToSteps: [
      'Recite this tasbih 75 times in EACH rakaat (75 x 4 = 300 total): "Subhanallah, walhamdulillah, wa la ilaha illallah, wallahu akbar."',
      '1) Standing after Al-Fatihah & surah: 15x tasbih.',
      '2) Ruku\' after regular ruku\' dzikir: 10x tasbih.',
      '3) I\'tidal after Rabbana lakal-hamd: 10x tasbih.',
      '4) First sujud after regular sujud dzikir: 10x tasbih.',
      '5) Sitting between two sujud after regular dzikir: 10x tasbih.',
      '6) Second sujud after regular sujud dzikir: 10x tasbih.',
      '7) Sitting briefly (istirahat) before standing up (or after tasyahhud before salam): 10x tasbih. (15 + 10 + 10 + 10 + 10 + 10 + 10 = 75x per rakaat.)'
    ],
    doa: {
      title: 'Doa After Shalat Tasbih',
      arabic:
        'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ. اللَّهُمَّ إِنِّي أَسْأَلُكَ تَوْفِيقَ أَهْلِ الْهُدَىٰ، وَأَعْمَالَ أَهْلِ الْيَقِينِ، وَمُنَاصَحَةَ أَهْلِ التَّوْبَةِ، وَعَزْمَ أَهْلِ الصَّبْرِ، وَوَجَلَ أَهْلِ الْخَشْيَةِ، وَطَلَبَ أَهْلِ الرَّغْبَةِ',
      latin:
        'Allahumma inni as\'aluka tawfiqa ahlil-huda, wa a\'mala ahlil-yaqin, wa munashahata ahlit-taubah, wa \'azma ahlish-shabri, wa wajala ahlil-khasyyah, wa thalaba ahlir-raghbah.',
      translation:
        'O Allah, I ask You for the success of the guided, the deeds of the certain, the sincerity of the repentant, the resolve of the patient, the awe of the God-fearing, and the longing of the hopeful.',
      basis: 'Sunan Abi Dawud 1297 (tasbih method); classical Syafi\'i closing du\'a.'
    }
  },
  {
    id: 'shalat-witir',
    name: 'Shalat Witir',
    scope: 'general',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '1 or 3 rakaat (odd total)',
    bestTime: 'After Isya until Fajr. Close your night prayers with Witir (after Tahajjud if waking up).',
    virtue:
      'Strongly emphasized Sunnah Mu\'akkadah: "Make Witir the last of your night prayers" (Bukhari 998, Muslim 751).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatal-witri rak\'atan lillahi ta\'ala (or rak\'ataini + rak\'atan for 3 rakaat).',
      translation: 'I intend to pray one rakaat of Witir sunnah prayer for Allah the Almighty.'
    },
    howToSteps: [
      'For 3 rakaat (most practiced in Mazhab Syafi\'i): pray 2 rakaat with salam, then 1 final rakaat with salam.',
      'Recommended surahs: Al-A\'la (rakaat 1), Al-Kafirun (rakaat 2), Al-Ikhlas + Al-Falaq + An-Nas (rakaat 3).',
      'After salam, recite Subhanal-Malikil-Quddus 3 times (lengthening the third).'
    ],
    doa: {
      title: 'Dzikir & Du\'a After Witir',
      arabic:
        'سُبْحَانَ الْمَلِكِ الْقُدُّوسِ (3x)، اللَّهُمَّ إِنَّا نَسْأَلُكَ إِيمَانًا دَائِمًا، وَقَلْبًا خَاشِعًا، وَعِلْمًا نَافِعًا، وَيَقِينًا صَادِقًا',
      latin:
        'Subhanal-malikil-quddus (3x). Allahumma inna nas\'aluka imanan da\'iman, wa qalban khasyi\'an, wa \'ilman nafi\'an, wa yaqinan shadiqan.',
      translation:
        'Glory be to the Sovereign, the Most Holy (3x). O Allah, we ask You for lasting faith, a humble heart, beneficial knowledge, and true certainty.',
      basis: 'Sunan an-Nasa\'i 1732 & Abi Dawud 1430 (dzikir); classical Syafi\'i du\'a.'
    }
  },
  {
    id: 'shalat-rawatib',
    name: 'Shalat Rawatib Mu\'akkadah',
    scope: 'general',
    days: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    rakaat: '12 rakaat daily (sets of 2)',
    bestTime: '2 before Subuh, 4 before & 2 after Dzuhur, 2 after Maghrib, 2 after Isya.',
    virtue:
      '"Whoever prays twelve rakaat in a day and night (aside from fardhu), a house will be built for him in Paradise" (Sahih Muslim 728, Tirmidzi 415).',
    niat: {
      arabic: 'أُصَلِّي سُنَّةَ الصُّبْحِ قَبْلِيَّةً رَكْعَتَيْنِ لِلَّهِ تَعَالَى',
      latin: 'Ushalli sunnatash-shubhi / dzuhri / maghribi / \'isya\'i qabliyatan (or ba\'diyatan) rak\'ataini lillahi ta\'ala.',
      translation: 'I intend to pray two rakaat of the sunnah prayer before/after [prayer name] for Allah the Almighty.'
    },
    howToSteps: [
      'Before Subuh: 2 rakaat light (Al-Kafirun & Al-Ikhlas). The Prophet never left these even while traveling.',
      'Before Dzuhur: 4 rakaat (2+2). After Dzuhur: 2 rakaat.',
      'After Maghrib: 2 rakaat. After Isya: 2 rakaat.',
      'When combining/shortening as Musafir, keeping at least 2 rakaat before Subuh and Witir is especially emphasized.'
    ],
    doa: {
      title: 'Doa After Sunnah Subuh / Rawatib',
      arabic:
        'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
      latin:
        'Ya Hayyu ya Qayyum birahmatika astaghits, ashlih li sya\'ni kullahu wa la takilni ila nafsi tharfata \'ain.',
      translation:
        'O Ever-Living, O Sustainer, in Your mercy I seek relief. Set right all of my affairs and do not leave me to myself even for the blink of an eye.',
      basis: 'Sunan an-Nasa\'i (As-Sunan al-Kubra); Hakim 1/545 (hasan).'
    }
  }
];
