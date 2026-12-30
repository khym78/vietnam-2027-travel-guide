const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const DATA = [
  { name: 'Hanoi', region: 'North', color: 'var(--c-hanoi)', dash: '', max: [20.1,21.5,23.7,28.0,32.0,34.0,33.6,32.9,32.0,29.8,26.4,22.2], rain: [20,20,35,105,165,265,255,275,245,155,60,20] },
  { name: 'Da Nang', region: 'Central', color: 'var(--c-danang)', dash: '', max: [25.2,26.4,28.5,31.1,33.6,35.0,34.5,34.1,32.1,29.6,27.7,25.3], rain: [85,25,20,35,85,90,85,115,310,650,430,215] },
  { name: 'Nha Trang', region: 'South-Central', color: 'var(--c-nhatrang)', dash: '', max: [27.2,28.0,29.4,31.1,32.4,32.7,32.5,32.7,31.8,30.0,28.6,27.3], rain: [40,15,30,35,70,60,35,50,160,300,330,155] },
  { name: 'Ho Chi Minh City', region: 'South', color: 'var(--c-hcmc)', dash: '', max: [32.3,33.4,34.4,35.1,34.5,33.3,32.6,32.5,32.2,32.0,32.1,31.7], rain: [15,5,10,50,220,310,295,270,325,265,115,50] },
  { name: 'Phu Quoc', region: 'South Island', color: 'var(--c-phuquoc)', dash: '', max: [30.8,31.4,32.2,32.7,32.1,31.0,30.0,29.9,29.8,30.6,31.3,30.9], rain: [35,30,55,150,300,415,420,545,475,385,170,60] },
  { name: 'Da Lat', region: 'Highlands', color: 'var(--c-dalat)', dash: '6 4', max: [22.3,24.0,25.0,25.2,24.5,23.4,22.8,22.5,22.8,22.5,21.7,21.4], rain: [14,10,50,170,190,215,230,250,280,240,85,20] }
];

const ITEMS = [
  { r:'North', name:'Hanoi', meta:'Old Quarter · street food', win:'Jan 6–22 · Feb 26–Mar 20', risk:'r-high', rl:'Smog', con:'Worst winter AQI Nov–Feb (often 200+); damp drizzle Feb–Mar; occasional warm spikes.', avoid:'May–Aug heat & humidity' },
  { r:'North', name:'Ha Long Bay / Cat Ba', meta:'Limestone karst cruises', win:'Feb 26–Mar 20 · Nov', risk:'r-med', rl:'Fog', con:'Mist can hide karst views Jan–Mar; chilly swim water; rare rough-sea cancellations.', avoid:'Jun–Aug heat & storms' },
  { r:'North', name:'Ninh Binh', meta:'Trang An boats · valleys', win:'Feb 26–Mar 20 · Nov', risk:'r-low', rl:'Grey skies', con:'Bare/brown rice fields vs. May–Jun green-gold; damp slippery stone steps.', avoid:'May–Aug scorching sun' },
  { r:'North', name:'Sapa', meta:'Trekking · Fansipan', win:'Feb 26–Mar 20 · Nov', risk:'r-high', rl:'Fog / bare', con:'Thick fog hides peaks; bare terraces (green Jun–Aug, gold Sep); 0–5°C winter nights.', avoid:'Dec–Jan freeze · holidays' },
  { r:'North', name:'Ha Giang Loop', meta:'Mountain motorbike passes', win:'Feb 26–Mar 20 · Nov', risk:'r-high', rl:'Roads', con:'Cold foggy cliffs; slick morning pavement; short daylight in Nov–Dec.', avoid:'Jun–Aug landslides · Tet' },
  { r:'Central', name:'Hue', meta:'Imperial Citadel · tombs', win:'Feb 26–Mar 20', risk:'r-med', rl:'Drizzle', con:'Residual clouds and light rain late Feb; warm days build late Mar (+1–2°C El Niño).', avoid:'May–Aug 40°C+ · Sep–Dec floods' },
  { r:'Central', name:'Hoi An & Da Nang', meta:'Lantern town · My Khe beach', win:'Feb 26–Mar 20', risk:'r-low', rl:'Cool sea', con:'Brisk/choppy sea in Feb; Old Town stays busy evenings (visit at sunrise).', avoid:'May–Aug heat · Oct–Nov floods' },
  { r:'Central', name:'Phong Nha', meta:'Giant caves · jungle rivers', win:'Feb 26–Mar 20', risk:'r-low', rl:'Cold water', con:'Cave swimming feels brisk; overcast skies limit sunlit photography.', avoid:'Sep–Nov cave closures' },
  { r:'Central', name:'Nha Trang', meta:'Islands · bay resorts', win:'Jan 6–22 · Feb 26–Mar 20', risk:'r-low', rl:'Choppy sea', con:'Winds reduce snorkel clarity; occasional cloudy cool afternoons.', avoid:'Oct–Dec heavy rain' },
  { r:'South', name:'Da Lat', meta:'Pine hills · cool cafes', win:'Jan 6–22 · Feb 26–Mar 20 · Nov', risk:'r-low', rl:'Chilly', con:'11–14°C nights; lower waterfall flow; weekdays best to skip local crowds.', avoid:'Jun–Aug breaks · weekends' },
  { r:'South', name:'Mui Ne', meta:'Sand dunes · kitesurfing', win:'Nov · Feb 26–Mar 20', risk:'r-med', rl:'Strong wind', con:'Gusts and rough surf (great for kitesurfing, poor for calm swims); blowing dune sand.', avoid:'Late Mar–May heat spike' },
  { r:'South', name:'Ho Chi Minh City', meta:'City · food · history', win:'Mid-Nov–Dec 21 · Jan 6–22', risk:'r-med', rl:'Still warm', con:'Still 31–32°C afternoons (coolest it gets); busy year-round.', avoid:'Feb–May 35°C+ heat' },
  { r:'South', name:'Phu Quoc', meta:'Island beaches · sunset', win:'Mid-Nov–Dec 21', risk:'r-med', rl:'Warm / rain', con:'30–32°C and humid; late-Nov showers cloud snorkels (May–Oct is cheaper but brings rough seas & debris).', avoid:'Mar–Apr heat · Jul–Sep storms' },
  { r:'South', name:'Mekong Delta', meta:'Floating markets · canals', win:'Late Nov–Dec 21', risk:'r-med', rl:'Warm / early', con:'30–32°C midday; short showers; floating markets thin out after 7 a.m.', avoid:'Feb–May heat & drought' }
];

const SUMMARY_TEXT = [
  'Vietnam 2027 Travel Timing Guide (Avoiding Peak Heat & Crowds)',
  '',
  '3 Best Windows:',
  '- Feb 26 – Mar 20: Best balance for North & Central (after Tet rail rush ends, drier than Jan, before April heat).',
  '- Jan 6 – 22: Coolest & driest nationwide (Jan is peak foreign month, book early).',
  '- Mid-Nov – Dec 21: Best for South (HCMC, Phu Quoc, Mekong), Da Lat & North. Skip Central (Nov flood risk).',
  '',
  '2027 Dates to Dodge:',
  '- Jan 23 – Feb 25: Tet railway/travel surge (official holiday Feb 4–10)',
  '- Apr 16–18: Hung Kings weekend',
  '- Apr 30 – May 3: Reunification / Labor Day',
  '- Sep 2–5: National Day 4-day spike',
  '- Dec 22 – Jan 5: Christmas & New Year peak',
  '',
  'Quick Packing Tip: Breathable clothes for warm afternoons, one light jacket for North/Da Lat nights, and an N95 mask for Hanoi winter smog.',
  '',
  'Full interactive chart & 14-destination table: ' + location.href
].join('\n');
