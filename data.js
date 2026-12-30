const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FULL_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const DATA = [
  { name: 'Hanoi', region: 'North, gateway', color: 'var(--c-hanoi)', dash: '', max: [20.1,21.5,23.7,28.0,32.0,34.0,33.6,32.9,32.0,29.8,26.4,22.2], rain: [20,20,35,105,165,265,255,275,245,155,60,20] },
  { name: 'Da Nang and Hoi An', region: 'Central', color: 'var(--c-danang)', dash: '', max: [25.2,26.4,28.5,31.1,33.6,35.0,34.5,34.1,32.1,29.6,27.7,25.3], rain: [85,25,20,35,85,90,85,115,310,650,430,215] },
  { name: 'Ho Chi Minh City', region: 'South, gateway', color: 'var(--c-hcmc)', dash: '', max: [32.3,33.4,34.4,35.1,34.5,33.3,32.6,32.5,32.2,32.0,32.1,31.7], rain: [15,5,10,50,220,310,295,270,325,265,115,50] },
  { name: 'Phu Quoc', region: 'South island', color: 'var(--c-phuquoc)', dash: '', max: [30.8,31.4,32.2,32.7,32.1,31.0,30.0,29.9,29.8,30.6,31.3,30.9], rain: [35,30,55,150,300,415,420,545,475,385,170,60] }
];

const ITEMS = [
  { r:'North', name:'Hanoi', badge:'Gateway', meta:'Optional one-night stop for flights', win:'January 6 to 22 or February 26 to March 20', risk:'r-high', rl:'Smog', con:'The air quality index goes above 150 about every second day in December and January, and light drizzle falls in February and March. Stop here only for a flight or one meal before leaving for the mountains or Ninh Binh.', avoid:'May to August heat and humidity' },
  { r:'North', name:'Lan Ha Bay and Cat Ba', badge:'', meta:'Overnight cruise instead of Ha Long day boats', win:'February 26 to March 20 or November', risk:'r-med', rl:'Fog', con:'Mist can block views of the limestone islands from January to March. The water is cold for swimming, and rough seas cancel a few boats. This bay gets far fewer day-trip boats than Ha Long Bay.', avoid:'June to August heat and storms' },
  { r:'North', name:'Ninh Binh', badge:'', meta:'Trang An boat rides and river valleys', win:'February 26 to March 20 or November', risk:'r-low', rl:'Grey skies', con:'Rice fields are brown after harvest instead of green or gold as in May and June, and wet stone steps get slippery. The air is cleaner than in Hanoi.', avoid:'May to August high heat' },
  { r:'North', name:'Sapa', badge:'', meta:'Mountain trekking, Fansipan, and villages', win:'February 26 to March 20 or November', risk:'r-high', rl:'Fog and bare terraces', con:'Thick fog blocks views of the peaks, and terraces sit bare compared with green June to August or gold September. Winter nights drop to 0 to 5°C.', avoid:'December to January cold and public holidays' },
  { r:'North', name:'Ha Giang Loop', badge:'', meta:'Mountain passes near the Chinese border', win:'February 26 to March 20 or November', risk:'r-high', rl:'Wet roads', con:'Fog covers the cliffs, morning pavement gets slick, and daylight ends early in November and December.', avoid:'June to August landslides and Tet' },
  { r:'Central', name:'Hue', badge:'', meta:'Imperial Citadel, royal tombs, and local food', win:'February 26 to March 20', risk:'r-med', rl:'Drizzle', con:'Clouds and light rain linger in late February, and afternoon temperatures rise in late March as El Nino warms the region by 1 to 2°C.', avoid:'May to August heat above 40°C and September to December floods' },
  { r:'Central', name:'Hoi An', badge:'', meta:'Old town at sunrise, reached via Da Nang airport', win:'February 26 to March 20', risk:'r-low', rl:'Cool sea', con:'The old town fills up in the evening, so visit at sunrise. Use Da Nang only as an airport transfer because its modern beach towers resemble resort cities elsewhere.', avoid:'May to August heat and October to November floods' },
  { r:'Central', name:'Phong Nha', badge:'', meta:'Limestone caves and jungle rivers', win:'February 26 to March 20', risk:'r-low', rl:'Cold water', con:'Cave water feels cold for swimming, and overcast skies reduce bright light for photos. The air stays clean and crowds remain low.', avoid:'September to November cave closures' },
  { r:'South', name:'Ho Chi Minh City', badge:'Gateway', meta:'Optional one to two nights for food and Mekong access', win:'Mid-November to December 21 or January 6 to 22', risk:'r-med', rl:'Heat and traffic', con:'Winter air is cleaner than in Hanoi, with fine-particle PM2.5 readings around 29 to 31 micrograms per cubic meter in December and January and about 20 in March. Expect 31 to 32°C afternoons and heavy traffic.', avoid:'February to May heat above 35°C' },
  { r:'South', name:'Mekong Delta', badge:'', meta:'Floating markets and canals', win:'Late November to December 21', risk:'r-med', rl:'Warm midday', con:'Midday temperatures reach 30 to 32°C, short rain showers pass through, and floating markets wind down after 7 am.', avoid:'February to May heat and drought' },
  { r:'South', name:'Phu Quoc', badge:'Optional beach', meta:'Warm winter beach ending only', win:'Mid-November to December 21', risk:'r-med', rl:'Warm and humid', con:'Afternoons stay at 30 to 32°C with high humidity, and late-November showers reduce snorkeling visibility. Skip this island if you do not want a beach stop.', avoid:'March to April heat and July to September storms' }
];

const SUMMARY_TEXT = [
  'Vietnam 2027 travel timing guide',
  '',
  'Three best travel windows:',
  '- February 26 to March 20: Best balance for the North and Central Vietnam. It starts after the Tet rail surge ends, is drier than January, and finishes before April heat.',
  '- January 6 to 22: Coolest and driest nationwide. January is peak foreign arrival month, so book early.',
  '- Mid-November to December 21: Best for Ho Chi Minh City, Phu Quoc, the Mekong Delta, and the North. Skip Central Vietnam because of November flood risk.',
  '',
  'Destinations:',
  '- North: Ninh Binh, Ha Giang Loop, Sapa, and Lan Ha Bay and Cat Ba instead of Ha Long Bay day cruises. Hanoi is an optional one-night gateway because the air quality index exceeds 150 about every second day in winter.',
  '- Central: Hue, Phong Nha, and Hoi An at sunrise. Use Da Nang only as an airport transfer.',
  '- South: Mekong Delta, plus Phu Quoc only for a warm winter beach. Ho Chi Minh City is an optional one to two night gateway with cleaner winter air than Hanoi, but hot afternoons and heavy traffic.',
  '- Removed: Nha Trang, Mui Ne, and Da Lat.',
  '',
  '2027 dates to avoid:',
  '- January 23 to February 25: Tet rail surge. Public holiday runs February 4 to 10.',
  '- April 16 to 18: Hung Kings weekend.',
  '- April 30 to May 3: Reunification and Labor Day.',
  '- September 2 to 5: National Day four-day weekend.',
  '- December 22 to January 5: Christmas and New Year peak.',
  '',
  'Full guide: ' + location.href
].join('\n');
