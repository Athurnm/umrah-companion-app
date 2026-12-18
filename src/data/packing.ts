import type { PackingCategory, PackingItem } from '../types';

export const PACKING_CATEGORIES: { id: PackingCategory; label: string }[] = [
  { id: 'pre-departure', label: 'Pre-Departure' },
  { id: 'already-bought', label: 'On Hand' },
  { id: 'uniforms-ihram', label: 'Uniforms & Ihram' },
  { id: 'sling-bag', label: 'Sling Bag' },
  { id: 'cabin-bag', label: 'Cabin Bag' },
  { id: 'checked-bag', label: 'Checked Bag' }
];

export const SEED_PACKING_ITEMS: PackingItem[] = [
  // Pre-Departure Actions + Sanitized Operational Flags
  {
    id: 'pre-print-backups',
    category: 'pre-departure',
    label: 'Print offline backups of flight bookings, family visas & Electronic ICV',
    note: 'Verify Meningitis and Polio appear on ICV certificate.'
  },
  {
    id: 'pre-install-esim',
    category: 'pre-departure',
    label: 'Install Saudi 5G eSIM over Wi-Fi; keep data OFF until landing',
    note: 'Confirm data/eSIM plans for Dara and family too.'
  },
  {
    id: 'pre-nusuk-rawdah',
    category: 'pre-departure',
    label: 'Confirm Nusuk accounts & Mon Dec 21 Rawdah permits for all travelers'
  },
  {
    id: 'pre-jago-sar',
    category: 'pre-departure',
    label: 'Check Bank Jago international settings & prepare 100-300 SAR small notes',
    note: '5/10/20 SAR notes for tipping, water, and discreet sedekah.'
  },
  {
    id: 'pre-unscented-sep',
    category: 'pre-departure',
    label: 'Inspect Kahf Hajj & Umrah kit + Glysolid labels; separate unscented items for Ihram'
  },
  {
    id: 'pre-offline-apps',
    category: 'pre-departure',
    label: 'Download offline apps: Nusuk, Qur\'an, Google Translate (Arabic), Haram/Nabawi maps'
  },
  {
    id: 'pre-grooming',
    category: 'pre-departure',
    label: 'Trim nails & groom before entering Ihram'
  },
  {
    id: 'pre-family-pnr',
    category: 'pre-departure',
    label: 'Verify separate outbound & return booking refs for Dara, Athar & family + JED terminal'
  },
  {
    id: 'pre-passport-spelling',
    category: 'pre-departure',
    label: 'Verify sibling surname spelling on outbound flight ticket matches passport'
  },
  {
    id: 'pre-hotels-train',
    category: 'pre-departure',
    label: 'Confirm Madinah/Makkah hotel assignment, rooming list & Wed Dec 23 Haramain train luggage truck'
  },

  // Already Bought / On Hand (defaultChecked: true)
  {
    id: 'bought-kahf-kit',
    category: 'already-bought',
    label: 'Kahf Hajj & Umrah Package',
    defaultChecked: true
  },
  {
    id: 'bought-scissors-clipper',
    category: 'already-bought',
    label: 'Folding stainless scissors + nail clipper kit',
    note: 'Checked bag only for flights.',
    defaultChecked: true
  },
  {
    id: 'bought-type-g',
    category: 'already-bought',
    label: 'Type G 3-pin Saudi travel adapter',
    defaultChecked: true
  },
  {
    id: 'bought-esim',
    category: 'already-bought',
    label: 'Saudi 5G eSIM (5GB / 10 days)',
    defaultChecked: true
  },
  {
    id: 'bought-icv',
    category: 'already-bought',
    label: 'Electronic ICV vaccine certificate',
    defaultChecked: true
  },

  // Uniforms & Ihram Rotation
  {
    id: 'uni-putih-seragam',
    category: 'uniforms-ihram',
    label: '1x Putih Seragam (Sat Dec 19 evening manasik)'
  },
  {
    id: 'uni-batik-4days',
    category: 'uniforms-ihram',
    label: 'Seragam Batik for 4 days (Sun Dec 20, Tue Dec 22, Sat Dec 26, Sun Dec 27)'
  },
  {
    id: 'uni-ihram-rotation',
    category: 'uniforms-ihram',
    label: '2x Ihram sets + Ihram belt (sabuk) + open-toe sandals (Wed Dec 23 & Sat Dec 26)'
  },

  // Daily Sling Bag (Haram & Masjid)
  {
    id: 'sling-docs-pouch',
    category: 'sling-bag',
    label: 'Passport pouch, visa copy, hotel address card (Arabic + English), pen'
  },
  {
    id: 'sling-shoe-bag',
    category: 'sling-bag',
    label: 'Drawstring shoe bag (tas sandal) with carabiner'
  },
  {
    id: 'sling-powerbank',
    category: 'sling-bag',
    label: 'Power bank (under 100Wh, cabin/sling only) + short USB-C cable'
  },
  {
    id: 'sling-sajadah-tasbih',
    category: 'sling-bag',
    label: 'Compact prayer mat (sajadah travel) + tasbih/counter'
  },
  {
    id: 'sling-bottles',
    category: 'sling-bag',
    label: 'Empty reusable bottle (Zamzam) + small wudhu spray bottle'
  },
  {
    id: 'sling-unscented-care',
    category: 'sling-bag',
    label: 'Unscented petroleum jelly, lip balm, pocket tissue, unscented wet wipes'
  },
  {
    id: 'sling-sunglasses-sar',
    category: 'sling-bag',
    label: 'Sunglasses + throat lozenges + small SAR notes (5/10/20 SAR)'
  },

  // Cabin Bag (Flight & First Arrival)
  {
    id: 'cabin-clothes',
    category: 'cabin-bag',
    label: '1 change of modest clothes + underwear + warm jacket/hoodie + thick socks'
  },
  {
    id: 'cabin-chargers',
    category: 'cabin-bag',
    label: 'Type G adapter + phone/watch chargers + neck pillow/eye mask'
  },
  {
    id: 'cabin-meds',
    category: 'cabin-bag',
    label: 'Personal essential meds (paracetamol, stomach, allergy, saline nasal spray, Oralit) in original packs'
  },
  {
    id: 'cabin-toiletries',
    category: 'cabin-bag',
    label: 'Travel-size toiletries (max 100ml per liquid)'
  },

  // Checked Bag (Main & Winter Layers)
  {
    id: 'checked-ihram-sandals',
    category: 'checked-bag',
    label: '2x Ihram sets + open-toe sandals (exposing ankles & top of foot)'
  },
  {
    id: 'checked-scissors',
    category: 'checked-bag',
    label: 'Folding scissors + nail clipper kit',
    note: 'Must stay in checked bag for flights.'
  },
  {
    id: 'checked-winter',
    category: 'checked-bag',
    label: 'Winter layers for Madinah nights (10-16 C): thermal base, jacket/hoodie, warm socks for Fajr marble floors'
  },
  {
    id: 'checked-sneakers',
    category: 'checked-bag',
    label: 'Broken-in walking sneakers (non-Ihram days & city tours)'
  },
  {
    id: 'checked-care-kit',
    category: 'checked-bag',
    label: 'Kahf Hajj & Umrah kit + Glysolid + sunscreen + blister plasters + surgical masks'
  },
  {
    id: 'checked-laundry-tote',
    category: 'checked-bag',
    label: 'Laundry detergent sheets + foldable hangers + dirty laundry bag + extra tote for oleh-oleh'
  }
];
