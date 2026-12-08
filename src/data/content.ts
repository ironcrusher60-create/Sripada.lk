import type { GalleryCategoryId, Language } from '../utils/pilgrimage';

export interface RouteInfo {
  id: string;
  name: Record<Language, string>;
  startLocation: Record<Language, string>;
  distance: string;
  durationNote: Record<Language, string>;
  difficulty: Record<Language, string>;
  description: Record<Language, string>;
  landmarks: Record<Language, string[]>;
  preparation: Record<Language, string>;
  image: string;
  coordinates: { lat: number; lng: number };
}

export interface GuideCardItem {
  id: string;
  iconKey:
    | 'calendar'
    | 'clothing'
    | 'water'
    | 'cloud'
    | 'home'
    | 'leaf'
    | 'heart'
    | 'shield';
  title: Record<Language, string>;
  summary: Record<Language, string>;
  points: Record<Language, string[]>;
}

export interface MapMarkerInfo {
  id: string;
  kind: 'summit' | 'trailhead';
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  lat: number;
  lng: number;
  elevation?: string;
}

export const SITE_BRAND = {
  englishName: 'Sri Pada Journey',
  sinhalaName: 'ශ්‍රී පාද වන්දනා',
  sinhalaSlogan: 'පියවරෙන් පියවර… ශ්‍රී පාද කරුණාවට',
  englishSlogan: 'Every Step Leads to Something Sacred.',
  agencyName: 'Rusiru Creatives',
};

export const NAV_ITEMS: Array<{
  id: string;
  label: Record<Language, string>;
}> = [
  { id: 'home', label: { si: 'මුල් පිටුව', en: 'Home' } },
  { id: 'about', label: { si: 'ශ්‍රී පාදය ගැන', en: 'About' } },
  { id: 'routes', label: { si: 'වන්දනා මාර්ග', en: 'Routes' } },
  { id: 'guide', label: { si: 'වන්දනා තොරතුරු', en: 'Guide' } },
  { id: 'gallery', label: { si: 'ඡායාරූප', en: 'Gallery' } },
  { id: 'videos', label: { si: 'වීඩියෝ', en: 'Videos' } },
  { id: 'map', label: { si: 'සිතියම', en: 'Map' } },
  { id: 'contact', label: { si: 'සම්බන්ධ වන්න', en: 'Contact' } },
];

export const HERO_COPY = {
  sinhalaTitleLine1: 'ශ්‍රී පාදස්ථානයට',
  sinhalaTitleLine2: 'සාදරයෙන් පිළිගනිමු',
  englishTitle: 'Welcome to Sri Pada',
  subtitle: {
    si: 'ශ්‍රී ලංකාවේ පූජනීයත්වය, සොබාදහමේ අසිරිය සහ වන්දනා ගමනක අධ්‍යාත්මික අත්දැකීම.',
    en: 'The sacred heritage, mountain majesty, and timeless spiritual pilgrimage of Sri Lanka.',
  },
  narrationLines: {
    si: [
      'ශ්‍රී ලංකාවේ අසිරිමත් කඳු මුදුනක…',
      'සොබාදහමේ නිහඬ සුන්දරත්වය මැද…',
      'අසීමිත භක්තියෙන් සහ ගෞරවයෙන් පිරුණු පූජනීය වන්දනා ගමනක්…',
      'ඔබ සාදරයෙන් පිළිගනිමු… ශ්‍රී පාදස්ථානයට.',
    ],
    en: [
      "High atop Sri Lanka's sacred mountain peak…",
      'Amidst the silent majesty of nature…',
      'A timeless pilgrimage filled with boundless devotion and reverence…',
      'Welcome… to the sacred summit of Sri Pada.',
    ],
  },
  enterButton: {
    si: 'ශ්‍රී පාද වන්දනාව අරඹන්න',
    en: 'Enter Sri Pada Journey',
  },
  skipButton: {
    si: 'ප්‍රධාන වෙබ් අඩවියට',
    en: 'Skip Welcome',
  },
  soundEnable: {
    si: 'වීඩියෝ හඬ සක්‍රිය කරන්න',
    en: 'Enable Video Sound',
  },
  soundMute: {
    si: 'වීඩියෝ හඬ නිහඬ කරන්න',
    en: 'Mute Video Sound',
  },
  narrationPlay: {
    si: 'හඬ හැඳින්වීම අසන්න',
    en: 'Play Narration',
  },
  narrationStop: {
    si: 'හඬ හැඳින්වීම නවතන්න',
    en: 'Stop Narration',
  },
  narrationLoading: {
    si: 'හඬ සූදානම් වෙමින්…',
    en: 'Preparing voice…',
  },
};

export const ABOUT_SECTION = {
  chapter: { si: 'පළමු පරිච්ඡේදය · පූජනීය ඉතිහාසය', en: 'Chapter I · Sacred Heritage' },
  heading: {
    si: 'ශ්‍රී පාදස්ථානය',
    en: 'The Sacred Mountain of Sri Lanka',
  },
  subheading: {
    si: 'මීටර් 2,243 ක උසින් යුත් සමනල ගිරි ශිඛරය',
    en: 'Rising 2,243 meters in the Central Highlands',
  },
  paragraphs: {
    si: [
      'මධ්‍යම කඳුකරයේ සමනල අඩවිය රක්ෂිතය මධ්‍යයේ මුහුදු මට්ටමේ සිට මීටර් 2,243ක් (අඩි 7,359ක්) උසින් නැගී සිටින ශ්‍රී පාදස්ථානය, ශ්‍රී ලංකාවේ අතිශයින්ම ගෞරවාදරයට පාත්‍ර වූ පූජනීය කඳු මුදුනයි.',
      'බෞද්ධ, හින්දු, ඉස්ලාම් හා ක්‍රිස්තියානි යන ප්‍රධාන ආගම් හතරක බැතිමතුන්ගේ වන්දනාවට පාත්‍ර වන කඳු මුදුනේ පිහිටි පූජනීය සිරිපා පද්මය, සංස්කෘතික සමගියේ සහ සාමයේ අසමසම සංකේතයකි.',
      'සෑම වසරකම උඳුවප් පුර පසළොස්වක පොහොයෙන් ඇරඹී වෙසක් පුර පසළොස්වක පොහොයෙන් නිමාවන සිරිපා වාරයේදී, ලක්ෂ සංඛ්‍යාත බැතිමතුන් “කරුණාවයි” යන සුහද ආශිර්වාදය මුවින් මුමුණමින්, සාමූහික ගෞරවයෙන් හා නිහතමානී භක්තියෙන් කඳු තරණය කරති.',
      'සමනල අඩවිය වැසි වනාන්තරය කැලණි, කළු, වලවේ හා මහවැලි ආදී ප්‍රධාන ගංගාවන්හි ජල පෝෂක ප්‍රදේශය වන අතර, හිමිදිරි “ඉර සේවය” හා කඳු මුදුනේ ත්‍රිකෝණාකාර ඡායාව සොබාදහමේ විස්මිත දායාදයකි.',
    ],
    en: [
      'Standing 2,243 meters (7,359 feet) above sea level within the Peak Wilderness Sanctuary of Sri Lanka’s Central Highlands, Sri Pada—known internationally as Adam’s Peak and locally as Samanala Kanda—is a mountain revered across generations.',
      'The sacred footprint impression at the Uda Maluwa summit holds profound spiritual significance across four major faiths: venerated by Buddhists as the footprint of the Buddha, by Hindus as Sivanolipathamalai (Shiva’s mountain), and by Muslims and Christians as Adam’s Peak.',
      'Each year from Unduvap Full Moon Poya Day in December until Vesak Full Moon Poya Day in May, hundreds of thousands of pilgrims ascend the mountain stairways in spirit of humility and shared goodwill, exchanging the traditional blessing “Karunawai” along the way.',
      'Beyond its spiritual heritage, the surrounding Peak Wilderness cloud forest nourishes the headwaters of Sri Lanka’s great rivers and gifts dawn climbers the unforgettable spectacle of Ira Sewaya—first light breaking across the highlands and casting the peak’s iconic triangular shadow.',
    ],
  },
  highlights: [
    {
      value: '2,243 m',
      label: { si: 'මුහුදු මට්ටමේ සිට උස', en: 'Summit Elevation' },
    },
    {
      value: 'Dec – May',
      label: { si: 'උඳුවප් සිට වෙසක් දක්වා වාරය', en: 'Unduvap to Vesak Season' },
    },
    {
      value: '6.8096° N',
      label: { si: 'සමනල අඩවිය අක්ෂාංශය', en: 'Peak Wilderness Latitude' },
    },
  ],
};

export const ROUTES_DATA: RouteInfo[] = [
  {
    id: 'nallathanniya',
    name: {
      si: 'හැටන් – නල්ලතන්නිය මාර්ගය',
      en: 'Hatton – Nallathanniya Route',
    },
    startLocation: {
      si: 'නල්ලතන්නිය (ඩැල්හවුසි), නුවරඑළිය දිස්ත්‍රික්කය',
      en: 'Nallathanniya (Dalhousie), Nuwara Eliya District',
    },
    distance: '5.0 km',
    durationNote: {
      si: 'සාමාන්‍යයෙන් පැය 3 – 5 (වන්දනාකරුවන්ගේ තදබදය මත වෙනස් වේ)',
      en: 'Typically 3 – 5 hours ascending (varies with crowd density)',
    },
    difficulty: {
      si: 'වඩාත් ජනප්‍රිය හා පහසුම මාර්ගය',
      en: 'Most Popular · Steep Continuous Steps',
    },
    description: {
      si: 'වර්තමානයේ වැඩිම බැතිමතුන් පිරිසක් භාවිතා කරන කෙටිම මාර්ගයයි. ඉහළ උන්නතාංශයකින් ආරම්භ වන බැවින් ගමන් දුර අඩු වන අතර, සිරිපා වාරයේදී රාත්‍රී ආලෝකය, විශ්‍රාම ස්ථාන සහ ප්‍රථමාධාර පහසුකම් මෙම මාර්ගය ඔස්සේ ක්‍රියාත්මක වේ.',
      en: 'The shortest and most widely used route to the summit. Starting from a higher highland elevation, it follows stone and concrete steps fitted with handrails, seasonal night illumination, tea stalls, and rest shelters.',
    },
    landmarks: {
      si: [
        'මකර තොරණ',
        'සාම චෛත්‍යය',
        'සීත ගඟුල',
        'ඉදිකටුපාන',
        'මහගිරිදඹ',
        'උඩ මළුව',
      ],
      en: [
        'Makara Thorana Gate',
        'Japanese Peace Pagoda',
        'Seetha Gangula',
        'Idikatupana (Needle Pass)',
        'Mahagiri Damba',
        'Uda Maluwa Summit',
      ],
    },
    preparation: {
      si: 'රාත්‍රී හා අලුයම කාලයේ දැඩි සීතලක් පවතින බැවින් උණුසුම් ජැකට්, හිස්වැසුම් හා පහසු පාවහන් රැගෙන යන්න.',
      en: 'Carry warm layers for summit winds, a rain poncho, water bottle, and comfortable cushioned walking shoes.',
    },
    image: '/assets/aistudio/Screenshot_20261208-083058_8860be98.jpg',
    coordinates: { lat: 6.8236, lng: 80.5114 },
  },
  {
    id: 'palabaddala',
    name: {
      si: 'රත්නපුර – පලාබද්දල මාර්ගය',
      en: 'Ratnapura – Palabaddala Route',
    },
    startLocation: {
      si: 'පලාබද්දල / සිරිපාගම, රත්නපුර දිස්ත්‍රික්කය',
      en: 'Palabaddala / Siripagama, Ratnapura District',
    },
    distance: '8.3 km',
    durationNote: {
      si: 'සාමාන්‍යයෙන් පැය 6 – 9 ක පා ගමනක්',
      en: 'Typically 6 – 9 hours depending on pace',
    },
    difficulty: {
      si: 'ඓතිහාසික රජ මාවත · දිගු තරණය',
      en: 'Historic Royal Trail · Endurance Climb',
    },
    description: {
      si: 'පැරණි රජ දරුවන් සහ පාරම්පරික වන්දනාකරුවන් ගමන් ගත් ඓතිහාසික මාර්ගයයි. සමනල අඩවිය වන පියස මැදින් පැරණි ගල් පියගැට ඔස්සේ ගමන් කරන මෙම මාර්ගය අධ්‍යාත්මික නිහඬතාව අගය කරන්නන්ට විශේෂිතය.',
      en: 'The ancient royal pilgrimage footpath climbing from the Ratnapura lowlands through lush Peak Wilderness forest. Less commercialized than Nallathanniya, it rewards climbers with historic rest stops and forest tranquility.',
    },
    landmarks: {
      si: [
        'ශ්‍රී පලාබද්දල රජමහා විහාරය',
        'පවනැල්ල',
        'ගෙත්තම්පාන',
        'ධර්මරාජගල',
        'අහස් ගව්ව',
        'උඩ මළුව',
      ],
      en: [
        'Sri Palabaddala Rajamaha Viharaya',
        'Pavanella',
        'Gettampana',
        'Dharmarajagala',
        'Ahas Gauwa',
        'Uda Maluwa',
      ],
    },
    preparation: {
      si: 'පා ගමන දිගු බැවින් අතිරේක පානීය ජලය, පෝෂ්‍යදායී සුළු ආහාර, විදුලි පන්දමක් සහ ප්‍රමාණවත් විවේක කාලයක් සැලසුම් කරන්න.',
      en: 'Pack extra water, energy snacks, a reliable headlamp or torch, and allow ample daytime and rest intervals.',
    },
    image: '/assets/aistudio/Screenshot_20261208-083330_a3464688.jpg',
    coordinates: { lat: 6.8017, lng: 80.471 },
  },
  {
    id: 'erathna',
    name: {
      si: 'කුරුවිට – එරත්න මාර්ගය',
      en: 'Kuruwita – Erathna Route',
    },
    startLocation: {
      si: 'එරත්න, කුරුවිට, රත්නපුර දිස්ත්‍රික්කය',
      en: 'Erathna, Kuruwita, Ratnapura District',
    },
    distance: '12.8 km',
    durationNote: {
      si: 'සාමාන්‍යයෙන් පැය 7 – 10 ක වනගත ගමනක්',
      en: 'Typically 7 – 10 hours through rainforest',
    },
    difficulty: {
      si: 'වනගත අභියෝගාත්මක මාර්ගය',
      en: 'Challenging · Wilderness Sanctuary Trail',
    },
    description: {
      si: 'සමනල අඩවියේ ස්වාභාවික වන සෞන්දර්යය, දිය ඇලි සහ සීතල ගංගා අසලින් ගමන් කරමින් ඉහළදී පලාබද්දල මාර්ගයට සම්බන්ධ වන සුන්දර වන්දනා මාවතකි.',
      en: 'A deeply scenic wilderness ascent through dense forest corridors, mountain streams, and stone steps before converging with the Palabaddala route on the upper ridge.',
    },
    landmarks: {
      si: [
        'එරත්න ආරම්භක ස්ථානය',
        'වර්ණගල',
        'සීත ගඟුල',
        'හැරමිටිපාන',
        'ගලමැදුර',
        'උඩ මළුව',
      ],
      en: [
        'Erathna Trailhead',
        'Warnagala',
        'Seetha Gangula',
        'Heramitipana',
        'Galamedura',
        'Uda Maluwa',
      ],
    },
    preparation: {
      si: 'මුහුණු ආවරණ නොවන පරිදි ජල ආරක්ෂිත බෑග්, කූඩැල්ලන්ගෙන් ආරක්ෂා වන මේස් සහ පූර්ව ශාරීරික සූදානම වැදගත් වේ.',
      en: 'Recommended for experienced walkers; wear leech socks in damp sections and carry waterproof gear.',
    },
    image: '/assets/aistudio/Screenshot_20261208-083453_0720e965.jpg',
    coordinates: { lat: 6.845, lng: 80.4022 },
  },
  {
    id: 'maliboda',
    name: {
      si: 'මලිබොඩ මාර්ගය',
      en: 'Maliboda Trail',
    },
    startLocation: {
      si: 'මලිබොඩ, දැරණියගල ප්‍රදේශය, කෑගල්ල දිස්ත්‍රික්කය',
      en: 'Maliboda, Deraniyagala Area, Kegalle District',
    },
    distance: '28.7 km',
    durationNote: {
      si: 'දිගු වනගත ගමනක් (පළපුරුදු මඟපෙන්වීම සුදුසුය)',
      en: 'Extended full-day / overnight wilderness trek',
    },
    difficulty: {
      si: 'දිගුම සාම්ප්‍රදායික වන මාර්ගය',
      en: 'Longest Traditional Forest Corridor',
    },
    description: {
      si: 'ශ්‍රී පාදය කරා දිවෙන දිගුම සාම්ප්‍රදායික වනගත මාර්ගය වන අතර, දැරණියගල කඳු පන්ති ඔස්සේ ගොස් එරත්න මාර්ගය හා එක්වේ. වියළි කාලගුණය සහ පළපුරුදු කණ්ඩායම් සඳහා පමණක් සුදුසුය.',
      en: 'The longest traditional approach across rugged jungle ridges from Maliboda before connecting into the Erathna corridor. Best suited only to seasoned trekkers with local guidance during dry-season months.',
    },
    landmarks: {
      si: [
        'මලිබොඩ ආරම්භය',
        'දැරණියගල වන පෙදෙස',
        'එරත්න සන්ධිය',
        'උඩ මළුව',
      ],
      en: [
        'Maliboda Village Trailhead',
        'Peak Wilderness Ridges',
        'Erathna Junction',
        'Uda Maluwa Summit',
      ],
    },
    preparation: {
      si: 'වනජීවී නීතිරීති පිළිපැදීම, පළපුරුදු ප්‍රදේශීය මඟපෙන්වන්නෙකු සමඟ ගමන් කිරීම සහ ප්‍රමාණවත් ආහාර ජලය රැගෙන යාම අත්‍යවශ්‍ය වේ.',
      en: 'Confirm seasonal trail status beforehand, travel with an experienced local guide, and carry full expedition provisions.',
    },
    image: '/assets/aistudio/Screenshot_20261208-083202_b0093b07.jpg',
    coordinates: { lat: 6.8906, lng: 80.4225 },
  },
];

export const GUIDE_CARDS: GuideCardItem[] = [
  {
    id: 'season',
    iconKey: 'calendar',
    title: {
      si: 'සිරිපා වන්දනා වාරය',
      en: 'Pilgrimage Season',
    },
    summary: {
      si: 'උඳුවප් පොහොයෙන් ඇරඹී වෙසක් පොහොයෙන් නිමාවේ.',
      en: 'Runs from Unduvap Full Moon (December) to Vesak Full Moon (May).',
    },
    points: {
      si: [
        'නිල වන්දනා සමය තුළ මාර්ග ආලෝකකරණය සහ කුඩා වෙළඳසැල් විවෘතව පවතී.',
        'සති අන්ත හා පොහොය දිනවල විශාල බැතිමතුන් පිරිසක් පැමිණෙන බැවින් සතියේ දින වඩාත් නිදහස්ය.',
        'අවාරයේදී මාර්ග අඳුරු වන අතර වැසි, මීදුම හා වනජීවී සීමා පිළිබඳ පූර්ව විමසීමක් කළ යුතුය.',
      ],
      en: [
        'During official season months, trail lights, tea kiosks, and medical points operate.',
        'Weekends and Poya full-moon holidays attract very heavy crowds; weekdays offer calmer climbs.',
        'In the off-season (June–November), paths are unlit, rainy, and shelters are closed.',
      ],
    },
  },
  {
    id: 'clothing',
    iconKey: 'clothing',
    title: {
      si: 'සුදුසු ඇඳුම් හා පාවහන්',
      en: 'Clothing & Footwear',
    },
    summary: {
      si: 'පහළ උණුසුමත් කඳු මුදුනේ දැඩි සීතලත් සඳහා ස්ථර ලෙස ඇඳුම් අඳින්න.',
      en: 'Dress in breathable layers with a warm windproof jacket for the summit.',
    },
    points: {
      si: [
        'ආරම්භයේදී සැහැල්ලු ඇඳුම් සහ ඉහළට යත්ම උණුසුම් ජැකට්, හිස්වැසුම් හා අත්වැසුම් භාවිතා කරන්න.',
        'ලිස්සා නොයන සැපපහසු ක්‍රීඩා පාවහන් හෝ ඇවිදීමේ සපත්තු පළඳින්න.',
        'වැසි ආරක්ෂක කබායක් (Raincoat) සහ අතිරේක මේස් යුගලයක් රැගෙන යන්න.',
      ],
      en: [
        'Start light for the warm ascent, then layer up with a fleece, beanie, and windbreaker near the peak.',
        'Wear well-broken-in shoes with reliable grip for thousands of stone steps.',
        'Pack a lightweight rain poncho and dry spare socks.',
      ],
    },
  },
  {
    id: 'food-water',
    iconKey: 'water',
    title: {
      si: 'ආහාර සහ පානීය ජලය',
      en: 'Food & Hydration',
    },
    summary: {
      si: 'ප්‍රමාණවත් පිරිසිදු ජලය සහ සැහැල්ලු ශක්තිජනක ආහාර රැගෙන යන්න.',
      en: 'Carry reusable water bottles and light, easily digestible snacks.',
    },
    points: {
      si: [
        'නැවත භාවිතා කළ හැකි ජල බෝතලයක් රැගෙන ගොස් ප්ලාස්ටික් අපද්‍රව්‍ය අවම කරන්න.',
        'රටඉඳි, කෙසෙල්, බිස්කට් හෝ කුඩා ධාන්‍ය ආහාර ගමන අතරතුර ශක්තිය ලබා දෙයි.',
        'ගමනට පෙර බර ආහාර ගැනීමෙන් වැළකී සමබර සැහැල්ලු ආහාර ගන්න.',
      ],
      en: [
        'Bring a reusable bottle to refill responsibly and minimize single-use plastic.',
        'Carry quick energy foods like bananas, dates, nuts, or biscuits.',
        'Avoid heavy, greasy meals right before beginning the steep stair climb.',
      ],
    },
  },
  {
    id: 'weather',
    iconKey: 'cloud',
    title: {
      si: 'කාලගුණය සහ කඳුකර තත්ත්වය',
      en: 'Weather & Mountain Conditions',
    },
    summary: {
      si: 'මීටර් 2,243 උස කඳු මුදුනේ කාලගුණය මිනිත්තු කිහිපයකින් වෙනස් විය හැක.',
      en: 'At 2,243 m, temperatures drop sharply and mist or rain can arrive quickly.',
    },
    points: {
      si: [
        'අලුයම කාලයේ උඩ මළුවේ සුළඟ හා සීතල බෙහෙවින් වැඩි බැවින් සූදානම්ව සිටින්න.',
        'හදිසි වැසි හා ලිස්සන සුළු පියගැට පිළිබඳව නිරන්තර අවධානයෙන් ගමන් කරන්න.',
        'සිරිපා මළුවේ රැඳී සිටීමේදී තෙත ඇඳුම් වෙනස් කර වියළි ඇඳුම් ඇඳීම සුදුසුය.',
      ],
      en: [
        'Pre-dawn winds at Uda Maluwa feel markedly colder than the valley trailhead.',
        'Steps become slick after mountain mist or showers—take measured, steady footing.',
        'Keep spare warm layers sealed in a waterproof pouch inside your daypack.',
      ],
    },
  },
  {
    id: 'resting',
    iconKey: 'home',
    title: {
      si: 'විශ්‍රාම ස්ථාන හා පහසුකම්',
      en: 'Resting Points & Facilities',
    },
    summary: {
      si: 'වාරය තුළ අම්බලම්, තේ කඩ, වැසිකිළි හා ප්‍රථමාධාර ස්ථාන පවතී.',
      en: 'Seasonal ambalama shelters, tea stalls, washrooms, and first-aid posts line main trails.',
    },
    points: {
      si: [
        'නල්ලතන්නිය සහ රත්නපුර මාර්ගවල සාම්ප්‍රදායික විශ්‍රාම ශාලා (අම්බලම්) පිහිටා ඇත.',
        'උණුසුම් තේ, කෝපි හා මූලික පහසුකම් සිරිපා වාරයේදී මග දෙපසින් ලබාගත හැක.',
        'පොහොය දිනවල අධික තදබදය නිසා ඉහළ මාර්ගයේ රැඳී සිටීමට සිදු විය හැකි බව මතක තබා ගන්න.',
      ],
      en: [
        'Traditional resting halls (Ambalama) offer sheltered pauses along Nallathanniya and Palabaddala.',
        'Hot tea and snacks are sold at seasonal roadside kiosks along the Hatton approach.',
        'Peak weekend nights can cause slow queues near Mahagiri Damba—keep patience and warm layers handy.',
      ],
    },
  },
  {
    id: 'environment',
    iconKey: 'leaf',
    title: {
      si: 'පරිසර සංරක්ෂණය',
      en: 'Environmental Stewardship',
    },
    summary: {
      si: 'සමනල අඩවිය අභයභූමියේ ජල මූලාශ්‍ර හා වනාන්තරය රැක ගැනීම අප සැමගේ වගකීමකි.',
      en: 'Protect the Peak Wilderness Biosphere Reserve—pack out every piece of waste.',
    },
    points: {
      si: [
        'පොලිතින්, ප්ලාස්ටික් බෝතල් හා ආහාර දවටන කිසිවිටෙකත් වනාන්තරයට හෝ මාර්ගයට නොදමන්න.',
        'ඔබ රැගෙන යන සියලුම අපද්‍රව්‍ය නැවත පහළ කසළ බඳුන් වෙත රැගෙන එන්න.',
        'වනජීවීන්ට හෝ ශාකවලට හානි නොවන ලෙස නිහඬව ගමන් කරන්න.',
      ],
      en: [
        'Never discard plastic wrappers, bottles, or tissues along stairs or forest slopes.',
        'Carry a dedicated trash pouch to bring all waste back down to trailhead collection bins.',
        'Refrain from picking highland flora or disturbing wildlife in the sanctuary.',
      ],
    },
  },
  {
    id: 'respect',
    iconKey: 'heart',
    title: {
      si: 'පූජනීය ස්ථානයේ ගෞරවනීය හැසිරීම',
      en: 'Respectful Etiquette & Traditions',
    },
    summary: {
      si: 'ශ්‍රී පාදස්ථානය පූජනීය පින්බිමකි; සංයමයෙන් හා කරුණාවෙන් හැසිරෙන්න.',
      en: 'Maintain humility, respectful dress, and quiet reverence at the sacred summit.',
    },
    points: {
      si: [
        'සංයමයෙන් යුතු විනීත ඇඳුමින් සැරසී උඩ මළුවට පිවිසෙන්න; සම්ප්‍රදායිකව පාවහන් ගලවා වන්දනා කරන්න.',
        'උඩ මළුවේදී ශබ්ද නගා කතා කිරීමෙන් වළකින්න; “කරුණාවයි” යන වදනින් අන් අයට ආචාර කරන්න.',
        'ඡායාරූප ගැනීමේදී භාවනා හා වන්දනා කටයුතුවල යෙදෙන බැතිමතුන්ට බාධා නොකරන්න.',
      ],
      en: [
        'Dress modestly (shoulders and knees covered) and remove shoes before entering the Uda Maluwa terrace.',
        'Speak softly, avoid intrusive photography during rituals, and yield politely on narrow stairs.',
        'Embrace traditional courtesy—pilgrims warmly greet one another with “Karunawai”.',
      ],
    },
  },
  {
    id: 'safety',
    iconKey: 'shield',
    title: {
      si: 'ආරක්ෂාව හා වැදගත් උපදෙස්',
      en: 'Pilgrim Safety Guidance',
    },
    summary: {
      si: 'ඔබේ ශාරීරික සෞඛ්‍යය හා පවුලේ සාමාජිකයන්ගේ ආරක්ෂාවට මුල් තැන දෙන්න.',
      en: 'Climb at a steady, sustainable pace and keep your group together.',
    },
    points: {
      si: [
        'හදවත් රෝග, ඇදුම හෝ දණහිස් ආබාධ ඇති අය වෛද්‍ය උපදෙස් මත අවශ්‍ය ඖෂධ රැගෙන යන්න.',
        'කණ්ඩායමක් ලෙස ගමන් කිරීමේදී වැඩිහිටියන් හා කුඩා දරුවන් පිළිබඳ නිරන්තර අවධානය යොමු කරන්න.',
        'තදබදය අධික අවස්ථාවලදී අත්වැට අල්ලාගෙන සන්සුන්ව පියවර තබන්න.',
      ],
      en: [
        'Consult a physician if managing heart, respiratory, or knee conditions, and carry personal medications.',
        'Use handrails on steep upper flights and descend cautiously to protect your knees.',
        'Keep children and elders within sight and carry a charged headlamp or flashlight.',
      ],
    },
  },
];

export const MAP_MARKERS: MapMarkerInfo[] = [
  {
    id: 'summit',
    kind: 'summit',
    name: {
      si: 'ශ්‍රී පාද මළුව (උඩ මළුව)',
      en: "Sri Pada Summit (Adam's Peak)",
    },
    subtitle: {
      si: 'සමනල කඳු මුදුන · පූජනීය ශ්‍රී පාදස්ථානය',
      en: 'Sacred Footprint Sanctuary · Central Highlands',
    },
    lat: 6.8096,
    lng: 80.4994,
    elevation: '2,243 m',
  },
  {
    id: 'nallathanniya',
    kind: 'trailhead',
    name: {
      si: 'නල්ලතන්නිය (හැටන් මාර්ග ආරම්භය)',
      en: 'Nallathanniya (Dalhousie Trailhead)',
    },
    subtitle: {
      si: 'හැටන් – නල්ලතන්නිය මාර්ගය · 5.0 km',
      en: 'Hatton Route Start · 5.0 km to Summit',
    },
    lat: 6.8236,
    lng: 80.5114,
  },
  {
    id: 'palabaddala',
    kind: 'trailhead',
    name: {
      si: 'පලාබද්දල (රත්නපුර මාර්ග ආරම්භය)',
      en: 'Palabaddala (Ratnapura Trailhead)',
    },
    subtitle: {
      si: 'රත්නපුර – පලාබද්දල මාර්ගය · 8.3 km (සිරිපාගම සිට)',
      en: 'Ratnapura Historic Route · 8.3 km from Siripagama',
    },
    lat: 6.8017,
    lng: 80.471,
  },
  {
    id: 'siripagama',
    kind: 'trailhead',
    name: {
      si: 'සිරිපාගම බස් නැවතුම',
      en: 'Siripagama Bus Stop',
    },
    subtitle: {
      si: 'රත්නපුර ප්‍රවේශ මධ්‍යස්ථානය',
      en: 'Southern Approach Gateway',
    },
    lat: 6.793,
    lng: 80.4497,
  },
  {
    id: 'erathna',
    kind: 'trailhead',
    name: {
      si: 'එරත්න (කුරුවිට මාර්ග ආරම්භය)',
      en: 'Erathna (Kuruwita Trailhead)',
    },
    subtitle: {
      si: 'කුරුවිට – එරත්න මාර්ගය · 12.8 km',
      en: 'Kuruwita Wilderness Route · 12.8 km to Summit',
    },
    lat: 6.845,
    lng: 80.4022,
  },
];

export const GALLERY_CATEGORIES: Array<{
  id: GalleryCategoryId;
  label: Record<Language, string>;
}> = [
  { id: 'all', label: { si: 'සියලුම ඡායාරූප', en: 'All Photos' } },
  { id: 'majesty', label: { si: 'ශ්‍රී පාදයේ අසිරිය', en: 'Majesty of Sri Pada' } },
  { id: 'sunrise', label: { si: 'හිරු උදාව', en: 'Sunrise' } },
  {
    id: 'clouds',
    label: { si: 'වලාකුළු අතරින් ශ්‍රී පාදය', en: 'Through the Clouds' },
  },
  { id: 'routes', label: { si: 'වන්දනා මාර්ග', en: 'Pilgrimage Trails' } },
  { id: 'summit', label: { si: 'උඩ මළුව', en: 'Uda Maluwa' } },
  { id: 'nature', label: { si: 'සොබාදහම', en: 'Nature' } },
  { id: 'night', label: { si: 'රාත්‍රී වන්දනාව', en: 'Night Pilgrimage' } },
];
