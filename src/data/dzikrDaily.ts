import type { DzikrItem } from '../types';

export const MORNING_EVENING_ITEMS: DzikrItem[] = [
  // Morning Du'a (04:00 - 14:59 AST)
  {
    id: 'me-morning-knowledge',
    category: 'morning-evening',
    period: 'morning',
    title: 'Beneficial Knowledge & Halal Rizq',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    latin:
      "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan thayyiban, wa 'amalan mutaqabbalan.",
    translation:
      'Ask Allah for useful knowledge, pure lawful provision, and deeds that are accepted.',
    basis: 'Sunan Ibn Majah 925 (recited after Fajr).',
    targetCount: 1
  },
  {
    id: 'me-morning-dominion',
    category: 'morning-evening',
    period: 'morning',
    title: 'Morning Dominion & Goodness',
    arabic:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    latin:
      "Ashbahna wa ashbahal-mulku lillah, wal-hamdulillahi, la ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli syai'in qadir.",
    translation:
      'Acknowledge that the morning and all sovereignty belong solely to Allah, worthy of all praise.',
    basis: 'Sahih Muslim 2723.',
    targetCount: 1
  },
  {
    id: 'me-morning-reliance',
    category: 'morning-evening',
    period: 'morning',
    title: 'Morning Reliance on Allah',
    arabic:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    latin:
      'Allahumma bika ashbahna, wa bika amsaina, wa bika nahya, wa bika namutu, wa ilaikan-nusyur.',
    translation:
      'By Allah we enter morning and evening, live and pass away, and to Him is the resurrection.',
    basis: 'Sunan At-Tirmidzi 3391.',
    targetCount: 1
  },
  {
    id: 'me-morning-sayyidul-istighfar',
    category: 'morning-evening',
    period: 'morning',
    title: 'Sayyidul Istighfar (Morning)',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    latin:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastatha'tu, a'udzu bika min syarri ma shana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidzanbi faghfir li fa innahu la yaghfirudz-dzunuba illa anta.",
    translation:
      'The master prayer for forgiveness, affirming Allah as Lord, recognizing His blessings, and seeking mercy for faults.',
    basis: 'Sahih Bukhari 6306.',
    targetCount: 1
  },
  {
    id: 'me-morning-afini',
    category: 'morning-evening',
    period: 'morning',
    title: 'Health for Body, Hearing & Sight',
    arabic:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ',
    latin:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi bashari, la ilaha illa anta.",
    translation:
      'Request well-being and safety for the body, hearing, and eyesight.',
    basis: 'Sunan Abi Dawud 5090.',
    targetCount: 3
  },
  {
    id: 'me-morning-protection',
    category: 'morning-evening',
    period: 'morning',
    title: 'Protection in Allah\'s Name',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    latin:
      "Bismillahilladzi la yadhurru ma'asmihi syai'un fil ardhi wa la fis-sama'i wa huwas-sami'ul 'alim.",
    translation:
      'With Allah\'s name, nothing on earth or in heaven can cause harm; He hears and knows all.',
    basis: 'Sunan Abi Dawud 5088, Sunan At-Tirmidzi 3388.',
    targetCount: 3
  },
  {
    id: 'me-morning-hasbiyallah',
    category: 'morning-evening',
    period: 'morning',
    title: 'Sufficiency of Allah',
    arabic:
      'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    latin:
      "Hasbiyallahu la ilaha illa huwa 'alaihi tawakkaltu wa huwa rabbul 'arsyil 'azhim.",
    translation:
      'Allah is sufficient for me; none deserves worship beside Him. In Him I trust, Lord of the mighty Throne.',
    basis: 'Sunan Abi Dawud 5081 (adapted from QS 9:129).',
    targetCount: 7
  },
  {
    id: 'me-morning-tawhid',
    category: 'morning-evening',
    period: 'morning',
    title: 'Morning Tawhid Declaration',
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    latin:
      "La ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli syai'in qadir.",
    translation:
      'None is worthy of worship except Allah alone; dominion and praise are His over all things.',
    basis: 'Sahih Muslim 2693.',
    targetCount: 10
  },
  {
    id: 'me-morning-tasbih',
    category: 'morning-evening',
    period: 'morning',
    title: 'Morning Tasbih',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    latin: 'Subhanallahi wa bihamdihi.',
    translation: 'Glory be to Allah and praise belongs to Him.',
    basis: 'Sahih Muslim 2692 (100x morning and evening).',
    targetCount: 100
  },

  // Evening Du'a (15:00 - 03:59 AST)
  {
    id: 'me-evening-dominion',
    category: 'morning-evening',
    period: 'evening',
    title: 'Evening Dominion & Protection',
    arabic:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    latin:
      "Amsaina wa amsal-mulku lillah, wal-hamdulillahi, la ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli syai'in qadir.",
    translation:
      'Acknowledge that the evening and all sovereignty belong solely to Allah, worthy of all praise.',
    basis: 'Sahih Muslim 2723.',
    targetCount: 1
  },
  {
    id: 'me-evening-reliance',
    category: 'morning-evening',
    period: 'evening',
    title: 'Evening Reliance on Allah',
    arabic:
      'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
    latin:
      'Allahumma bika amsaina, wa bika ashbahna, wa bika nahya, wa bika namutu, wa ilaikal-mashir.',
    translation:
      'By Allah we enter evening and morning, live and pass away, and to Him is the final return.',
    basis: 'Sunan At-Tirmidzi 3391.',
    targetCount: 1
  },
  {
    id: 'me-evening-refuge',
    category: 'morning-evening',
    period: 'evening',
    title: 'Refuge in Allah\'s Perfect Words',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    latin: "A'udzu bikalimatillahit-tammati min syarri ma khalaq.",
    translation:
      'Seek refuge in the complete words of Allah from harm in anything created.',
    basis: 'Sahih Muslim 2709.',
    targetCount: 3
  },
  {
    id: 'me-evening-sayyidul-istighfar',
    category: 'morning-evening',
    period: 'evening',
    title: 'Sayyidul Istighfar (Evening)',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    latin:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastatha'tu, a'udzu bika min syarri ma shana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidzanbi faghfir li fa innahu la yaghfirudz-dzunuba illa anta.",
    translation:
      'The master prayer for forgiveness, affirming Allah as Lord, recognizing His blessings, and seeking mercy for faults.',
    basis: 'Sahih Bukhari 6306.',
    targetCount: 1
  },
  {
    id: 'me-evening-afini',
    category: 'morning-evening',
    period: 'evening',
    title: 'Health for Body, Hearing & Sight',
    arabic:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ',
    latin:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi bashari, la ilaha illa anta.",
    translation:
      'Request well-being and safety for the body, hearing, and eyesight.',
    basis: 'Sunan Abi Dawud 5090.',
    targetCount: 3
  },
  {
    id: 'me-evening-protection',
    category: 'morning-evening',
    period: 'evening',
    title: 'Protection in Allah\'s Name',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    latin:
      "Bismillahilladzi la yadhurru ma'asmihi syai'un fil ardhi wa la fis-sama'i wa huwas-sami'ul 'alim.",
    translation:
      'With Allah\'s name, nothing on earth or in heaven can cause harm; He hears and knows all.',
    basis: 'Sunan Abi Dawud 5088, Sunan At-Tirmidzi 3388.',
    targetCount: 3
  },
  {
    id: 'me-evening-hasbiyallah',
    category: 'morning-evening',
    period: 'evening',
    title: 'Sufficiency of Allah',
    arabic:
      'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    latin:
      "Hasbiyallahu la ilaha illa huwa 'alaihi tawakkaltu wa huwa rabbul 'arsyil 'azhim.",
    translation:
      'Allah is sufficient for me; none deserves worship beside Him. In Him I trust, Lord of the mighty Throne.',
    basis: 'Sunan Abi Dawud 5081 (adapted from QS 9:129).',
    targetCount: 7
  },
  {
    id: 'me-evening-tawhid',
    category: 'morning-evening',
    period: 'evening',
    title: 'Evening Tawhid Declaration',
    arabic:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    latin:
      "La ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli syai'in qadir.",
    translation:
      'None is worthy of worship except Allah alone; dominion and praise are His over all things.',
    basis: 'Sahih Muslim 2693.',
    targetCount: 10
  },
  {
    id: 'me-evening-tasbih',
    category: 'morning-evening',
    period: 'evening',
    title: 'Evening Tasbih',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    latin: 'Subhanallahi wa bihamdihi.',
    translation: 'Glory be to Allah and praise belongs to Him.',
    basis: 'Sahih Muslim 2692 (100x morning and evening).',
    targetCount: 100
  }
];
