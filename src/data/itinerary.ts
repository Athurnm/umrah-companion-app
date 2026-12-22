import type { DaySchedule } from '../types';

export const TRIP_DAYS: DaySchedule[] = [
  {
    dayIndex: 0,
    dateIso: '2026-12-19',
    shortLabel: 'Prep',
    dateLabel: 'Sat, Dec 19',
    title: 'Jakarta Transit & Manasik',
    location: 'Jakarta',
    heroSummary: 'Settle obligations and ask forgiveness from family and colleagues before evening manasik.',
    primaryDressCode: 'Putih Seragam',
    keyAlert: 'Final briefing at 19:30 WIB (Putih Seragam). Luggage outside door at 03:00 WIB.',
    items: [
      {
        id: 'd0-checkin',
        timeLabel: '14:00 - 17:00',
        tz: 'WIB',
        title: 'Check-in at Jakarta transit hotel',
        details: 'Keep cabin and checked bags separated before evening briefing.',
        dressCode: 'Casual',
        isPrepTask: true
      },
      {
        id: 'd0-manasik',
        timeLabel: '19:30 - Done',
        tz: 'WIB',
        title: 'Manasik, final briefing, ramah tamah & rest',
        details: 'Confirm hotel rooming list and Haramain train timing with tour leader.',
        dressCode: 'Putih Seragam',
        isPrepTask: true
      }
    ]
  },
  {
    dayIndex: 1,
    dateIso: '2026-12-20',
    shortLabel: 'D1',
    dateLabel: 'Sun, Dec 20',
    title: 'CGK -> Jeddah -> Madinah',
    location: 'Transit to Madinah',
    heroSummary: 'Direct 10h10m flight from Jakarta to Jeddah, then coach transfer to Madinah.',
    primaryDressCode: 'Seragam Batik',
    keyAlert: 'Switch eSIM data ON only after landing in Jeddah. Arrival in Madinah may run late.',
    items: [
      {
        id: 'd1-luggage',
        timeLabel: '03:00',
        tz: 'WIB',
        title: 'Place checked luggage outside hotel room door',
        details: 'Keep scissors/clipper inside checked bag; carry meds & 100ml toiletries in cabin.',
        alertLevel: 'warning',
        isPrepTask: true
      },
      {
        id: 'd1-airport',
        timeLabel: '04:30',
        tz: 'WIB',
        title: 'Depart transit hotel to CGK Terminal 2',
        dressCode: 'Seragam Batik',
        isPrepTask: true
      },
      {
        id: 'd1-takeoff',
        timeLabel: '08:35',
        tz: 'WIB',
        title: 'Take off CGK T2 -> Jeddah Terminal H',
        details: '10h 10m direct flight. Hydrate and rest before Madinah bus transfer.'
      },
      {
        id: 'd1-land',
        timeLabel: '14:45',
        tz: 'AST',
        title: 'Land in Jeddah, immigration & bus to Madinah',
        details: 'Turn on Saudi eSIM data; verify Musafir Jama\'/Qashar rules.',
        linkedDuaId: 'ruling-musafir'
      },
      {
        id: 'd1-hotel',
        timeLabel: '19:30',
        tz: 'AST',
        title: 'Check-in Madinah hotel & dinner',
        details: 'Buffer expectation: arrival/check-in may run late night.',
        alertLevel: 'info'
      },
      {
        id: 'd1-rest',
        timeLabel: '21:00',
        tz: 'AST',
        title: 'Free program & rest',
        details: 'Set alarm for 03:00 AST Subuh prep at Masjid an-Nabawi.'
      }
    ]
  },
  {
    dayIndex: 2,
    dateIso: '2026-12-21',
    shortLabel: 'D2',
    dateLabel: 'Mon, Dec 21',
    title: 'Madinah & Raudhah',
    location: 'Madinah',
    heroSummary: 'First full day at Masjid an-Nabawi with morning Ziarah & Raudhah permit slot.',
    keyAlert: 'Keep Nusuk Raudhah permit ready at 09:00 AST. Stay hydrated and use unscented moisturizer for dry desert air.',
    items: [
      {
        id: 'd2-subuh',
        timeLabel: '03:00 - 06:00',
        tz: 'AST',
        title: 'Subuh prep & prayer at Masjid an-Nabawi',
        details: 'Wear warm socks for cold Fajr marble floors.',
        linkedDuaId: 'dua-entering-mosque',
        isPrepTask: true
      },
      {
        id: 'd2-breakfast',
        timeLabel: '07:00 - 08:00',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd2-raudhah',
        timeLabel: '09:00',
        tz: 'AST',
        title: 'Ziarah around Nabawi & Raudhah',
        details: 'Requires Nusuk permit. Speak softly during Salam.',
        alertLevel: 'warning',
        linkedDuaId: 'dua-madinah-salam',
        isPrepTask: true
      },
      {
        id: 'd2-dzuhur',
        timeLabel: '11:00',
        tz: 'AST',
        title: 'Dzuhur prep at Masjid an-Nabawi'
      },
      {
        id: 'd2-lunch',
        timeLabel: '13:00 - 14:00',
        tz: 'AST',
        title: 'Hotel lunch'
      },
      {
        id: 'd2-ashar',
        timeLabel: '14:30',
        tz: 'AST',
        title: 'Ashar prep & manasik refresh'
      },
      {
        id: 'd2-maghrib',
        timeLabel: '17:00',
        tz: 'AST',
        title: 'Maghrib & Isya prep at Masjid an-Nabawi'
      },
      {
        id: 'd2-dinner',
        timeLabel: '19:00 - 22:00',
        tz: 'AST',
        title: 'Dinner, free program & rest'
      }
    ]
  },
  {
    dayIndex: 3,
    dateIso: '2026-12-22',
    shortLabel: 'D3',
    dateLabel: 'Tue, Dec 22',
    title: 'Madinah City Tour',
    location: 'Madinah',
    heroSummary: 'Morning tour to Masjid Quba, Jabal Uhud, and Kebun Kurma; prep Ihram tonight.',
    primaryDressCode: 'Seragam Batik',
    keyAlert: 'Leave hotel in wudhu for Masjid Quba. Pack large luggage tonight before sleep.',
    items: [
      {
        id: 'd3-subuh',
        timeLabel: '03:00',
        tz: 'AST',
        title: 'I\'tikaf & Subuh prep',
        linkedDuaId: 'dua-entering-mosque'
      },
      {
        id: 'd3-breakfast',
        timeLabel: '07:00 - 08:00',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd3-tour',
        timeLabel: '08:30 - 12:30',
        tz: 'AST',
        title: 'Madinah City Tour',
        details: 'Masjid Quba, Jabal Uhud, Kebun Kurma, passing Masjid Qiblatain & Khandaq.',
        dressCode: 'Seragam Batik',
        linkedDuaId: 'ruling-masjid-quba',
        isPrepTask: true
      },
      {
        id: 'd3-lunch',
        timeLabel: '13:00 - 14:00',
        tz: 'AST',
        title: 'Return to hotel for lunch'
      },
      {
        id: 'd3-ashar',
        timeLabel: '14:30',
        tz: 'AST',
        title: 'Ashar prep & free program'
      },
      {
        id: 'd3-dinner',
        timeLabel: '19:00 - 20:00',
        tz: 'AST',
        title: 'Dinner'
      },
      {
        id: 'd3-rest',
        timeLabel: '22:00',
        tz: 'AST',
        title: 'Free program & rest',
        details: 'Stage Ihram #1, belt, sandals, and unscented toiletries for tomorrow.',
        isPrepTask: true
      }
    ]
  },
  {
    dayIndex: 4,
    dateIso: '2026-12-23',
    shortLabel: 'D4',
    dateLabel: 'Wed, Dec 23',
    title: 'Miqat Bir Ali -> 1st Umrah',
    location: 'Madinah -> Makkah',
    heroSummary:
      'Check-out & bus 14:00 -> Miqat Bir Ali -> Haramain train 16:50 to Makkah (boxed dinner on train) -> 1st Umrah tonight.',
    primaryDressCode: 'Ihram #1',
    keyAlert:
      'Check-out & bus both at 14:00: pack before Nabawi & go down to lobby 15m early (13:45). Train shifted to 16:50; boxed dinner distributed on train. Men must remove underwear before Niat Ihram at Bir Ali.',
    items: [
      {
        id: 'd4-subuh',
        timeLabel: '03:00 - 06:00',
        tz: 'AST',
        title: "I'tikaf & Subuh prep"
      },
      {
        id: 'd4-breakfast',
        timeLabel: '07:00 - 08:00',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd4-luggage',
        timeLabel: '10:00',
        tz: 'AST',
        title: 'Pack & stage luggage before Nabawi',
        details:
          'Pack suitcases before heading to Masjid Nabawi so 14:00 check-out and elevator queues do not delay the bus; confirm luggage truck vs carry-on.',
        alertLevel: 'warning',
        isPrepTask: true
      },
      {
        id: 'd4-sunnah-ihram-meal',
        timeLabel: '11:00',
        tz: 'AST',
        title: 'Sunnah Ihram grooming & hotel meal before Dzuhur',
        details:
          'Mandi wajib combined with niat mandi sunnah ihram, shave, and trim nails (complete all before Niat Ihram later). Eat at the hotel before walking to Masjid an-Nabawi.',
        linkedDuaId: 'dua-mandi-ihram',
        isPrepTask: true
      },
      {
        id: 'd4-dzuhur',
        timeLabel: '12:20',
        tz: 'AST',
        title: "Dzuhur (4 rakaat) & Ashar Jama' Taqdim at Masjid Nabawi",
        details:
          "Pray Dzuhur 4 rakaat behind the Nabawi imam (no need to wear Ihram cloth yet), then continue Ashar Jama' Taqdim. Syafi'i mu'tamad note: Nabawi is inside Madinah city bounds, so 4-rakaat Ashar (without qashar) is safer here.",
        alertLevel: 'info',
        linkedDuaId: 'dua-jama-taqdim-dzuhur',
        isPrepTask: true
      },
      {
        id: 'd4-checkout-ihram',
        timeLabel: '13:00 - 13:45',
        tz: 'AST',
        title: 'Change into Ihram #1 & head to lobby early (13:45)',
        details:
          'Return to hotel to put on Ihram #1 (men may still wear underwear from the hotel until Bir Ali). Descend to the lobby 15 min before 14:00 to beat elevator queues and key handover.',
        dressCode: 'Ihram #1',
        alertLevel: 'warning',
        isPrepTask: true
      },
      {
        id: 'd4-miqat',
        timeLabel: '14:00',
        tz: 'AST',
        title: 'Check-out 14:00 & bus to Miqat Bir Ali (Niat Umrah & Talbiyah)',
        details:
          "Hotel check-out & bus departure both at 14:00 to Miqat Bir Ali. Men MUST remove underwear before speaking Niat Umrah, then recite Talbiyah clearly aloud. (Muthawwif's Madinah boxed dinner is distributed on the train.)",
        dressCode: 'Ihram #1',
        alertLevel: 'warning',
        linkedDuaId: 'dua-niat-umrah',
        isPrepTask: true
      },
      {
        id: 'd4-station',
        timeLabel: '16:00',
        tz: 'AST',
        title: 'Arrive Madinah Haramain Train Station (~50 min buffer)',
        details:
          'Finish at Bir Ali and arrive at the station around 16:00 (~50 min buffer before 16:50 departure). Keep wudhu & carry-on ready.'
      },
      {
        id: 'd4-train',
        timeLabel: '16:50',
        tz: 'AST',
        title: 'Haramain Train Madinah -> Makkah & boxed dinner on board',
        details:
          'Train shifted from 15:30 to 16:50. Muthawwif distributes Madinah boxed dinner on the train. Keep reciting Talbiyah.',
        alertLevel: 'info',
        linkedDuaId: 'dua-talbiyah'
      },
      {
        id: 'd4-maghrib-takhir',
        timeLabel: '17:45',
        tz: 'AST',
        title: "Niat Jama' Ta'khir Maghrib (on the train)",
        details:
          "When Maghrib enters on the train, you MUST hold Niat Jama' Ta'khir in your heart before Maghrib time ends (valid while musafir status continues through both prayers).",
        alertLevel: 'warning',
        linkedDuaId: 'dua-jama-takhir-maghrib',
        isPrepTask: true
      },
      {
        id: 'd4-checkin',
        timeLabel: '19:15',
        tz: 'AST',
        title: "Arrive Makkah & Jama' Ta'khir Qashar Maghrib (3) + Isya (2)",
        details:
          'At Masjidil Haram, pray solo or with group (outside main imam): Maghrib 3 rakaat, then Isya qashar 2 rakaat (valid for 3 full days Dec 24-26; pray 4 if staying 4+ full days). Guard wudhu in crowds.',
        linkedDuaId: 'dua-jama-takhir-maghrib'
      },
      {
        id: 'd4-umrah1',
        timeLabel: '20:30',
        tz: 'AST',
        title: "1st Umrah (Tawaf, Sa'i, Tahallul)",
        details: 'Verify all 5 Rukun in order; exit Ihram with Tahallul.',
        alertLevel: 'info',
        linkedDuaId: 'dua-hajar-aswad',
        isPrepTask: true
      }
    ]
  },
  {
    dayIndex: 5,
    dateIso: '2026-12-24',
    shortLabel: 'D5',
    dateLabel: 'Thu, Dec 24',
    title: 'Makkah Recovery & Worship',
    location: 'Makkah',
    heroSummary: 'Recover from 1st Umrah night while guarding midday sleep windows.',
    keyAlert: 'Guard 09:00-11:00 and 14:30-15:30 rest windows to stay sharp for Subuh.',
    items: [
      {
        id: 'd5-subuh',
        timeLabel: '04:30 - 07:00',
        tz: 'AST',
        title: 'Group Subuh at Masjidil Haram (meet at lobby)',
        linkedDuaId: 'dua-entering-mosque'
      },
      {
        id: 'd5-breakfast',
        timeLabel: '07:00 - 08:00',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd5-nap',
        timeLabel: '09:00',
        tz: 'AST',
        title: 'Free program (ideal recovery nap window)',
        alertLevel: 'info'
      },
      {
        id: 'd5-dzuhur',
        timeLabel: '11:00',
        tz: 'AST',
        title: 'Dzuhur prep at Masjidil Haram'
      },
      {
        id: 'd5-lunch',
        timeLabel: '13:00 - 14:00',
        tz: 'AST',
        title: 'Hotel lunch'
      },
      {
        id: 'd5-afternoon',
        timeLabel: '14:30 - 20:30',
        tz: 'AST',
        title: 'Free program, Ashar, Maghrib, Isya at Masjidil Haram'
      },
      {
        id: 'd5-dinner',
        timeLabel: '21:00',
        tz: 'AST',
        title: 'Hotel dinner'
      },
      {
        id: 'd5-rest',
        timeLabel: '22:00',
        tz: 'AST',
        title: 'Rest & free program'
      }
    ]
  },
  {
    dayIndex: 6,
    dateIso: '2026-12-25',
    shortLabel: 'D6',
    dateLabel: 'Fri, Dec 25',
    title: 'Makkah Jum\'at',
    location: 'Makkah',
    heroSummary: 'Early Masjidil Haram arrival at 10:30 AST for Shalat Jum\'at.',
    keyAlert: 'Leave early at 10:30 AST for Friday Prayer; carry sling bag with Zamzam bottle & mat.',
    items: [
      {
        id: 'd6-subuh',
        timeLabel: '04:30 - 07:00',
        tz: 'AST',
        title: 'Group Subuh at Masjidil Haram'
      },
      {
        id: 'd6-breakfast',
        timeLabel: '07:00 - 08:00',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd6-rest',
        timeLabel: '09:00',
        tz: 'AST',
        title: 'Rest & free program'
      },
      {
        id: 'd6-jumat',
        timeLabel: '10:30',
        tz: 'AST',
        title: 'Early prep for Friday Prayer (Shalat Jum\'at)',
        details: 'Bring compact prayer mat, Zamzam bottle, and small SAR notes.',
        alertLevel: 'warning',
        linkedDuaId: 'ruling-jumat-haram',
        isPrepTask: true
      },
      {
        id: 'd6-lunch',
        timeLabel: '13:00 - 14:00',
        tz: 'AST',
        title: 'Hotel lunch'
      },
      {
        id: 'd6-free',
        timeLabel: '14:00',
        tz: 'AST',
        title: 'Free program'
      },
      {
        id: 'd6-maghrib',
        timeLabel: '16:00',
        tz: 'AST',
        title: 'Maghrib prep at Masjidil Haram'
      },
      {
        id: 'd6-dinner',
        timeLabel: '21:00',
        tz: 'AST',
        title: 'Dinner'
      },
      {
        id: 'd6-sleep',
        timeLabel: '22:00',
        tz: 'AST',
        title: 'Rest',
        details: 'Stage Seragam Batik and Ihram #2 for tomorrow\'s city tour.'
      }
    ]
  },
  {
    dayIndex: 7,
    dateIso: '2026-12-26',
    shortLabel: 'D7',
    dateLabel: 'Sat, Dec 26',
    title: 'Makkah Tour & 2nd Umrah',
    location: 'Makkah',
    heroSummary: 'Makkah City Tour + Ji\'ronah Miqat; 2nd Umrah is optional if family is fatigued.',
    primaryDressCode: 'Seragam Batik',
    keyAlert: 'Ihram prohibitions apply straight through 13:00-14:00 lunch after Miqat at Ji\'ronah.',
    items: [
      {
        id: 'd7-subuh',
        timeLabel: '04:30 - 07:00',
        tz: 'AST',
        title: 'Subuh at Masjidil Haram'
      },
      {
        id: 'd7-breakfast',
        timeLabel: '07:00 - 08:00',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd7-assembly',
        timeLabel: '08:30',
        tz: 'AST',
        title: 'Lobby assembly for Makkah City Tour',
        details: 'Wear Seragam Batik and bring Ihram #2 bag.',
        dressCode: 'Seragam Batik',
        isPrepTask: true
      },
      {
        id: 'd7-tour',
        timeLabel: '09:00',
        tz: 'AST',
        title: 'City Tour & Miqat at Ji\'ronah',
        details: 'Ummul Quro, Jabal Tsur, Arafah, Jabal Rahmah, passing Muzdalifah & Mina, then Miqat.',
        dressCode: 'Ihram #2',
        linkedDuaId: 'dua-niat-umrah'
      },
      {
        id: 'd7-lunch',
        timeLabel: '13:00 - 14:00',
        tz: 'AST',
        title: 'Hotel lunch (Ihram active)',
        details: 'Ihram prohibitions remain active from Ji\'ronah through lunch until Tahallul.',
        alertLevel: 'warning',
        linkedDuaId: 'ruling-jironah-lunch'
      },
      {
        id: 'd7-umrah2',
        timeLabel: '14:30',
        tz: 'AST',
        title: 'Depart to Masjidil Haram for 2nd Umrah',
        details: 'Optional if you or your family are fatigued; prioritize health and khusyu\' Tawaf.',
        alertLevel: 'info',
        linkedDuaId: 'dua-hajar-aswad'
      },
      {
        id: 'd7-dinner',
        timeLabel: '21:00',
        tz: 'AST',
        title: 'Dinner'
      },
      {
        id: 'd7-rest',
        timeLabel: '22:00',
        tz: 'AST',
        title: 'Free program & rest',
        details: 'Finish packing checked bags and titipan tote; scissors/clipper in checked bag.',
        isPrepTask: true
      }
    ]
  },
  {
    dayIndex: 8,
    dateIso: '2026-12-27',
    shortLabel: 'D8-9',
    dateLabel: 'Sun Dec 27 - Mon Dec 28',
    title: 'Tawaf Wada & Return Flight',
    location: 'Makkah -> JED -> CGK',
    heroSummary: 'Subuh + Tawaf Wada at Masjidil Haram, then morning coach to Jeddah for return flight.',
    primaryDressCode: 'Seragam Batik',
    keyAlert: 'Keep post-Tawaf Wada activities brief (breakfast + luggage pickup to airport bus).',
    items: [
      {
        id: 'd8-wada',
        timeLabel: '04:30 - 06:00',
        tz: 'AST',
        title: 'Subuh at Masjidil Haram + Tawaf Wada',
        details: 'Keep post-Tawaf activities brief before airport departure.',
        alertLevel: 'warning',
        linkedDuaId: 'ruling-tawaf-wada',
        isPrepTask: true
      },
      {
        id: 'd8-breakfast',
        timeLabel: '06:30 - 07:30',
        tz: 'AST',
        title: 'Hotel breakfast'
      },
      {
        id: 'd8-bags',
        timeLabel: '08:00',
        tz: 'AST',
        title: 'Checked bags outside room door',
        details: 'Verify all titipan items are packed and Zamzam/liquids follow checked limits.',
        isPrepTask: true
      },
      {
        id: 'd8-depart',
        timeLabel: '08:30',
        tz: 'AST',
        title: 'Depart hotel to Jeddah Airport (JED)',
        dressCode: 'Seragam Batik'
      },
      {
        id: 'd8-checkin',
        timeLabel: '10:00',
        tz: 'AST',
        title: 'Check-in at Jeddah Airport'
      },
      {
        id: 'd8-takeoff',
        timeLabel: '13:05',
        tz: 'AST',
        title: 'Take off JED -> CGK Terminal 2'
      },
      {
        id: 'd9-land',
        timeLabel: '02:45 (Mon Dec 28)',
        tz: 'WIB',
        title: 'Land at Soekarno-Hatta (CGK) Terminal 2'
      }
    ]
  }
];

export const BARAKAH_TIPS: { title: string; detail: string }[] = [
  {
    title: 'Settle Rights Before Boarding',
    detail: 'Clear obligations and ask forgiveness from family, parents, and colleagues before leaving Jakarta.'
  },
  {
    title: 'Guard Sleep Windows',
    detail: 'Nap during midday free slots (09:00-11:00 and 14:00-15:30 AST) to stay sharp for Tahajjud and Subuh.'
  },
  {
    title: 'Pace the 2nd Umrah',
    detail: 'Dec 26 Umrah is optional; prioritize health and khusyu\' Tawaf sunnah if you or your travel companions are tired.'
  },
  {
    title: 'Phone Quiet Mode',
    detail: 'Restrict the 5GB eSIM to family coordination, Nusuk, and maps; save photos for post-ritual moments.'
  },
  {
    title: 'Khidmat & Discreet Sedekah',
    detail: 'Carry 5/10/20 SAR notes for workers and cleaners; treat helping family in crowds as core worship (QS 2:197).'
  }
];
