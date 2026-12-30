const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const DATA = [
  { name: 'Hanoi', region: 'North (gateway)', color: 'var(--c-hanoi)', dash: '', max: [20.1,21.5,23.7,28.0,32.0,34.0,33.6,32.9,32.0,29.8,26.4,22.2], rain: [20,20,35,105,165,265,255,275,245,155,60,20] },
  { name: 'Da Nang / Hoi An', region: 'Central', color: 'var(--c-danang)', dash: '', max: [25.2,26.4,28.5,31.1,33.6,35.0,34.5,34.1,32.1,29.6,27.7,25.3], rain: [85,25,20,35,85,90,85,115,310,650,430,215] },
  { name: 'Ho Chi Minh City', region: 'South (gateway)', color: 'var(--c-hcmc)', dash: '', max: [32.3,33.4,34.4,35.1,34.5,33.3,32.6,32.5,32.2,32.0,32.1,31.7], rain: [15,5,10,50,220,310,295,270,325,265,115,50] },
  { name: 'Phu Quoc', region: 'South Island', color: 'var(--c-phuquoc)', dash: '', max: [30.8,31.4,32.2,32.7,32.1,31.0,30.0,29.9,29.8,30.6,31.3,30.9], rain: [35,30,55,150,300,415,420,545,475,385,170,60] }
];

const ITEMS = [
  { r:'North', name:'Hanoi', badge:'Gateway', meta:'Optional 1 night max · flights in/out', win:'Jan 6–22 · Feb 26–Mar 20', risk:'r-high', rl:'Smog', con:'Winter AQI frequently tops 150+ (every second day unhealthy Dec–Jan); damp drizzle Feb–Mar. Best as a quick food/flight stop before heading north or to Ninh Binh.', avoid:'May–Aug heat & humidity' },
  { r:'North', name:'Lan Ha Bay / Cat Ba', badge:'', meta:'Overnight cruise · replaces Ha Long day boats', win:'Feb 26–Mar 20 · Nov', risk:'r-med', rl:'Fog', con:'Mist can hide karst views Jan–Mar; chilly swim water; rare rough-sea cancellations. Far quieter than standard Ha Long day-cruise flotillas.', avoid:'Jun–Aug heat & storms' },
  { r:'North', name:'Ninh Binh', badge:'', meta:'Trang An boats · karst valleys', win:'Feb 26–Mar 20 · Nov', risk:'r-low', rl:'Grey skies', con:'Bare/brown rice fields vs. May–Jun green-gold; damp slippery stone steps. Much cleaner air than Hanoi.', avoid:'May–Aug scorching sun' },
  { r:'North', name:'Sapa', badge:'', meta:'Trekking · Fansipan · mountain villages', win:'Feb 26–Mar 20 · Nov', risk:'r-high', rl:'Fog / bare', con:'Thick fog hides peaks; bare terraces (green Jun–Aug, gold Sep); 0–5°C winter nights.', avoid:'Dec–Jan freeze · holidays' },
  { r:'North', name:'Ha Giang Loop', badge:'', meta:'Dramatic mountain passes', win:'Feb 26–Mar 20 · Nov', risk:'r-high', rl:'Roads', con:'Cold foggy cliffs; slick morning pavement; short daylight in Nov–Dec. Unmatched non-European scenery.', avoid:'Jun–Aug landslides · Tet' },
  { r:'Central', name:'Hue', badge:'', meta:'Imperial Citadel · royal tombs · cuisine', win:'Feb 26–Mar 20', risk:'r-med', rl:'Drizzle', con:'Residual clouds and light rain late Feb; warm days build late Mar (+1–2°C El Niño). Deeply distinct history.', avoid:'May–Aug 40°C+ · Sep–Dec floods' },
  { r:'Central', name:'Hoi An', badge:'', meta:'Old Town at sunrise · via Da Nang airport', win:'Feb 26–Mar 20', risk:'r-low', rl:'Cool sea', con:'Old Town stays busy evenings (go at sunrise). Skip Da Nang’s modern beach towers except as an airport transfer.', avoid:'May–Aug heat · Oct–Nov floods' },
  { r:'Central', name:'Phong Nha', badge:'', meta:'World-class caves · jungle rivers', win:'Feb 26–Mar 20', risk:'r-low', rl:'Cold water', con:'Cave swimming feels brisk; overcast skies limit sunlit photography. Clean air and rare landscapes.', avoid:'Sep–Nov cave closures' },
  { r:'South', name:'Ho Chi Minh City', badge:'Gateway', meta:'Optional 1–2 nights · food & Mekong hub', win:'Mid-Nov–Dec 21 · Jan 6–22', risk:'r-med', rl:'Heat / traffic', con:'Much cleaner air than Hanoi in winter (PM2.5 ~29–31 Dec–Jan, ~20 Mar), but hot (31–32°C) and big-city traffic.', avoid:'Feb–May 35°C+ heat' },
  { r:'South', name:'Mekong Delta', badge:'', meta:'Floating markets · canals', win:'Late Nov–Dec 21', risk:'r-med', rl:'Warm / early', con:'30–32°C midday; short showers; floating markets thin out after 7 a.m.', avoid:'Feb–May heat & drought' },
  { r:'South', name:'Phu Quoc', badge:'Optional beach', meta:'Warm winter beach ending only', win:'Mid-Nov–Dec 21', risk:'r-med', rl:'Warm / rain', con:'30–32°C and humid; late-Nov showers cloud snorkels. Skip if she does not need warm winter sea.', avoid:'Mar–Apr heat · Jul–Sep storms' }
];

const SUMMARY_TEXT = [
  'Vietnam 2027 Curated Travel Guide (Avoiding Heat, Crowds & Generic Stops)',
  '',
  '3 Best Windows:',
  '- Feb 26 – Mar 20: Best balance for North & Central (after Tet rail rush ends, drier than Jan, before April heat).',
  '- Jan 6 – 22: Coolest & driest nationwide (Jan is peak foreign month, book early).',
  '- Mid-Nov – Dec 21: Best for South (HCMC, Phu Quoc, Mekong) & North. Skip Central (Nov flood risk).',
  '',
  'Core Unique Stops:',
  '- North: Ninh Binh, Ha Giang Loop, Sapa, Lan Ha Bay / Cat Ba (instead of Ha Long day cruises). Hanoi = optional 1-night gateway (heavy winter smog AQI 150+).',
  '- Central: Hue, Phong Nha caves, Hoi An at sunrise (Da Nang = airport gateway only).',
  '- South: Mekong Delta (+ Phu Quoc only for warm winter beach). HCMC = optional 1–2 night gateway (cleaner winter air than Hanoi, but hot & busy).',
  '- Dropped: Nha Trang, Mui Ne, and Da Lat.',
  '',
  '2027 Dates to Dodge:',
  '- Jan 23 – Feb 25: Tet railway/travel surge (official holiday Feb 4–10)',
  '- Apr 16–18: Hung Kings weekend',
  '- Apr 30 – May 3: Reunification / Labor Day',
  '- Sep 2–5: National Day 4-day spike',
  '- Dec 22 – Jan 5: Christmas & New Year peak',
  '',
  'Full interactive guide: ' + location.href
].join('\n');
