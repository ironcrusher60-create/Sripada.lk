import type { GalleryPhoto } from '../utils/pilgrimage';

export const HERO_VIDEO_PATH =
  '/assets/aistudio/Welcome_Sri_Lanka___Episode_01_-_Sri_Pada__Adam_s_Peak__360p__f37eff26.mp4';

export const ROUTE_REFERENCE_MAP_IMAGE =
  '/assets/aistudio/Screenshot_20261208-083126_fe4ab420.jpg';

export const STORY_PHOTOS = {
  sacredFootprint: '/assets/aistudio/Screenshot_20261208-083424_2f7205d9.jpg',
  sunriseShadow: '/assets/aistudio/Screenshot_20261208-083215_ee4f1ced.jpg',
  aerialPeak: '/assets/aistudio/Screenshot_20261208-083202_b0093b07.jpg',
  mistyPeak: '/assets/aistudio/Screenshot_20261208-083140_5cb7c222.jpg',
  forestSteps: '/assets/aistudio/Screenshot_20261208-083330_a3464688.jpg',
  nightTrail: '/assets/aistudio/Screenshot_20261208-083151_eaf7afd9.jpg',
  peacePagoda: '/assets/aistudio/Screenshot_20261208-083453_0720e965.jpg',
  summitShrine: '/assets/aistudio/Screenshot_20261208-083357_6e0c06cd.jpg',
  summitBell: '/assets/aistudio/Screenshot_20261208-083248_8859aec1.jpg',
  twilightClouds: '/assets/aistudio/Screenshot_20261208-083301_67923f74.jpg',
  sunlitStairs: '/assets/aistudio/Screenshot_20261208-083058_8860be98.jpg',
  steepAscent: '/assets/aistudio/Screenshot_20261208-083438_31d73a68.jpg',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'sacred-footprint-dawn',
    src: '/assets/aistudio/Screenshot_20261208-083424_2f7205d9.jpg',
    primaryCategory: 'summit',
    categories: ['summit', 'sunrise'],
    aspect: 'wide',
    title: {
      si: 'ශ්‍රී පාද පද්මය අභියස උදෑසන වන්දනාව',
      en: 'Dawn Devotion at the Sacred Footprint',
    },
    caption: {
      si: 'හිරු නැගෙන හිමිදිරියේ උඩ මළුවේ ශ්‍රී පාද පද්මය අභියස පැවැත්වෙන භක්තිමත් වන්දනා හා පූජා චාරිත්‍ර.',
      en: 'Monks and devotees gathered in quiet reverence around the Sacred Footprint at Uda Maluwa as the first rays of morning light touch the summit.',
    },
    location: {
      si: 'උඩ මළුව · මීටර් 2,243',
      en: 'Uda Maluwa Summit · 2,243 m',
    },
  },
  {
    id: 'ira-sewaya-shadow',
    src: '/assets/aistudio/Screenshot_20261208-083215_ee4f1ced.jpg',
    primaryCategory: 'sunrise',
    categories: ['sunrise', 'clouds', 'majesty'],
    aspect: 'wide',
    title: {
      si: 'ඉර සේවය හා ශ්‍රී පාද ත්‍රිකෝණ ඡායාව',
      en: 'Ira Sewaya & the Triangular Mountain Shadow',
    },
    caption: {
      si: 'හිරු උදාවත් සමඟ වලාකුළු මුහුද මත පතිත වන ශ්‍රී පාද කන්දේ ඓතිහාසික ත්‍රිකෝණාකාර ඡායාව.',
      en: 'At sunrise, Sri Pada casts its unmistakable triangular shadow across the sea of highland clouds below the summit.',
    },
    location: {
      si: 'ශ්‍රී පාද කඳු මුදුන',
      en: 'Sri Pada Summit Ridge',
    },
  },
  {
    id: 'night-pilgrimage-lights',
    src: '/assets/aistudio/Screenshot_20261208-083151_eaf7afd9.jpg',
    primaryCategory: 'night',
    categories: ['night', 'routes'],
    aspect: 'wide',
    title: {
      si: 'රාත්‍රී වන්දනා මාවතේ ආලෝක රේඛාව',
      en: 'Illuminated Pilgrimage Trail by Night',
    },
    caption: {
      si: 'සිරිපා වාරයේ රාත්‍රී කාලයේ කඳු බෑවුම දිගේ උඩ මළුව තෙක් දිදුලන වන්දනා මාර්ගයේ ආලෝක පෙළ.',
      en: 'During the pilgrimage season, illuminated stairways trace a glowing path up the dark mountain face toward the sanctuary.',
    },
    location: {
      si: 'හැටන් – නල්ලතන්නිය මාර්ගය',
      en: 'Hatton – Nallathanniya Ascent',
    },
  },
  {
    id: 'twilight-clouds-ascent',
    src: '/assets/aistudio/Screenshot_20261208-083301_67923f74.jpg',
    primaryCategory: 'clouds',
    categories: ['clouds', 'night'],
    aspect: 'tall',
    title: {
      si: 'වලාකුළු මුහුදෙන් ඉහළට දිවෙන පියගැට පෙළ',
      en: 'Above the Cloud Sea at Twilight',
    },
    caption: {
      si: 'සීතල මීදුම සහ පහන් එළිය මැද අවසන් පියගැට පෙළ තරණය කරන බැතිමතුන්.',
      en: 'Pilgrims climb the final ridge steps suspended above a rolling sea of clouds as pre-dawn light breaks along the horizon.',
    },
    location: {
      si: 'මහගිරිදඹ · උඩ මළුව ආසන්නය',
      en: 'Mahagiri Damba Ridge',
    },
  },
  {
    id: 'aerial-emerald-cone',
    src: '/assets/aistudio/Screenshot_20261208-083202_b0093b07.jpg',
    primaryCategory: 'majesty',
    categories: ['majesty', 'nature'],
    aspect: 'wide',
    title: {
      si: 'මධ්‍යම කඳුකරයෙන් නැගී සිටින සමනල ගිර',
      en: 'The Emerald Cone of Samanala Kanda',
    },
    caption: {
      si: 'ඝන නිල්ලෙන් වැසුණු සමනල අඩවිය මධ්‍යයේ තේජස් ලෙස නැගී සිටින පූජනීය ශ්‍රී පාද කඳු මුදුන.',
      en: 'Rising sharply out of the Peak Wilderness Sanctuary, the forested spire of Sri Pada commands the central highlands.',
    },
    location: {
      si: 'සමනල අඩවිය රක්ෂිතය',
      en: 'Peak Wilderness Sanctuary',
    },
  },
  {
    id: 'misty-peak-clouds',
    src: '/assets/aistudio/Screenshot_20261208-083140_5cb7c222.jpg',
    primaryCategory: 'clouds',
    categories: ['clouds', 'majesty'],
    aspect: 'wide',
    title: {
      si: 'සුදු වලාකුළු වළල්ලෙන් වටවූ උඩ මළුව',
      en: 'Summit Embraced by Drifting Mist',
    },
    caption: {
      si: 'මීදුම් වලාකුළු අතරින් මොහොතින් මොහොත මතු වෙමින් සැඟවෙන ශ්‍රී පාදස්ථානයේ අසිරිමත් දසුන.',
      en: 'Highland clouds sweep softly around the steep peak, veiling and revealing the summit monastery.',
    },
    location: {
      si: 'ශ්‍රී පාද කඳු ශිඛරය',
      en: 'Sri Pada Peak',
    },
  },
  {
    id: 'valley-sunrise-view',
    src: '/assets/aistudio/Screenshot_20261208-083342_3e42475a.jpg',
    primaryCategory: 'sunrise',
    categories: ['sunrise', 'nature'],
    aspect: 'wide',
    title: {
      si: 'හිමිදිරි හිරු රැසින් නැහැවුණු කඳු නිම්නය',
      en: 'Morning Light Over the Highland Reservoirs',
    },
    caption: {
      si: 'වන්දනා මාර්ගයේ ඉහළ කොටසේ සිට පෙනෙන ජලාශ හා කඳු පන්ති මත පතිත වන රන්වන් හිරු කිරණ.',
      en: 'Golden sunrise illuminates the reservoirs and mountain valleys visible from the upper pilgrimage steps.',
    },
    location: {
      si: 'මධ්‍යම කඳුකර දර්ශන පථය',
      en: 'Upper Ascent Overlook',
    },
  },
  {
    id: 'pilgrims-sunrise-terrace',
    src: '/assets/aistudio/Screenshot_20261208-083313_3d22bf9c.jpg',
    primaryCategory: 'sunrise',
    categories: ['sunrise', 'summit'],
    aspect: 'wide',
    title: {
      si: 'උඩ මළුවේ ඉර සේවය නරඹන බැතිමතුන්',
      en: 'Pilgrims Welcoming Dawn at Uda Maluwa',
    },
    caption: {
      si: 'රාත්‍රී ගමන අවසානයේ උණුසුම් ඇඳුම් පැළඳ හිමිදිරි හිරු උදාව දැක බලා ගැනීමට එක්වූ වන්දනාකරුවන්.',
      en: 'Wrapped in warm wool caps after an overnight climb, pilgrims gather on the summit terrace to greet the sunrise.',
    },
    location: {
      si: 'උඩ මළුව මළුව',
      en: 'Summit Courtyard',
    },
  },
  {
    id: 'moss-stone-steps',
    src: '/assets/aistudio/Screenshot_20261208-083330_a3464688.jpg',
    primaryCategory: 'nature',
    categories: ['nature', 'routes'],
    aspect: 'wide',
    title: {
      si: 'වන අරණ මැද පාසි බැඳුණු පැරණි ගල් පඩිපෙළ',
      en: 'Moss-Lined Stone Steps Through the Forest',
    },
    caption: {
      si: 'සමනල අඩවියේ නිහඬ වන පියස මැදින් ඉහළට දිවෙන සියවස් ගණනක් පැරණි ගල් පියගැට පෙළ.',
      en: 'Centuries-old stone steps wind steadily upward beneath tall cloud-forest trees.',
    },
    location: {
      si: 'රත්නපුර – කුරුවිට වන මාර්ගය',
      en: 'Forest Pilgrimage Trail',
    },
  },
  {
    id: 'peace-pagoda-cliff',
    src: '/assets/aistudio/Screenshot_20261208-083453_0720e965.jpg',
    primaryCategory: 'nature',
    categories: ['nature', 'routes'],
    aspect: 'wide',
    title: {
      si: 'සාම චෛත්‍යය හා කඳු බෑවුම',
      en: 'Sri Pada Peace Pagoda Beneath the Cliff',
    },
    caption: {
      si: 'නල්ලතන්නිය මාර්ගය අසල කඳු පාමුල නිල් අහස යට බැබළෙන සුදුවන් සාම ස්තූපය.',
      en: 'The tranquil white Peace Pagoda stands near the Nallathanniya ascent against rugged mountain rock faces.',
    },
    location: {
      si: 'නල්ලතන්නිය ආසන්නය',
      en: 'Near Nallathanniya Trailhead',
    },
  },
  {
    id: 'sunlit-prayer-flags',
    src: '/assets/aistudio/Screenshot_20261208-083058_8860be98.jpg',
    primaryCategory: 'routes',
    categories: ['routes', 'nature'],
    aspect: 'wide',
    title: {
      si: 'බෞද්ධ කොඩිවැල් යටින් උදෑසන වන්දනා ගමන',
      en: 'Ascending Beneath Fluttering Flags',
    },
    caption: {
      si: 'හිරු එළිය වැටුණු හරිත පඳුරු අතරින් බැතිමතුන් පියවරෙන් පියවර කඳු මුදුන කරා ගමන් කරන අයුරු.',
      en: 'Pilgrims climb sunlit steps bordered by mountain foliage and colourful flags strung along the trail.',
    },
    location: {
      si: 'නල්ලතන්නිය මාර්ගය',
      en: 'Nallathanniya Steps',
    },
  },
  {
    id: 'steep-peak-stairway',
    src: '/assets/aistudio/Screenshot_20261208-083438_31d73a68.jpg',
    primaryCategory: 'routes',
    categories: ['routes', 'majesty'],
    aspect: 'wide',
    title: {
      si: 'ගිරි ශිඛරය දෙසට දිවෙන ඉහළ මාර්ගය',
      en: 'Approaching the Steep Summit Spire',
    },
    caption: {
      si: 'නිල් අහසේ වලාකුළු පසුබිමේ නැගී සිටින ශ්‍රී පාද ශිඛරය අභියසට ළඟා වන වන්දනා පියගැට පෙළ.',
      en: 'The stairway rises straight toward the rocky silhouette of the summit under crisp mountain skies.',
    },
    location: {
      si: 'ඉදිකටුපාන – මහගිරිදඹ අතර',
      en: 'Upper Ascent Section',
    },
  },
  {
    id: 'uda-maluwa-morning',
    src: '/assets/aistudio/Screenshot_20261208-083357_6e0c06cd.jpg',
    primaryCategory: 'summit',
    categories: ['summit'],
    aspect: 'wide',
    title: {
      si: 'උඩ මළුව ශ්‍රී පාද විහාර මන්දිරය',
      en: 'Uda Maluwa Summit Sanctuary',
    },
    caption: {
      si: 'මුහුදු මට්ටමේ සිට මීටර් 2,243ක් ඉහළින් පිහිටි රන්වන් වැටින් වටවූ පූජනීය උඩ මළුව.',
      en: 'The summit shrine enclosure framed by golden railings at 2,243 meters above sea level.',
    },
    location: {
      si: 'උඩ මළුව',
      en: 'Uda Maluwa',
    },
  },
  {
    id: 'summit-golden-railings',
    src: '/assets/aistudio/Screenshot_20261208-083410_4800c496.jpg',
    primaryCategory: 'summit',
    categories: ['summit'],
    aspect: 'wide',
    title: {
      si: 'ශ්‍රී පාද මළුවේ රන්වන් පවුර හා ශෛලමය ශිඛරය',
      en: 'Golden Balustrades of the Summit Shrine',
    },
    caption: {
      si: 'කඳු මුදුනේ පිහිටි ස්වාභාවික ගල් පර්වතය මත ඉදිකළ පූජනීය ස්ථානය හා මළුව.',
      en: 'The sacred rock pinnacle and surrounding gilded balustrades overlooking the central mountain range.',
    },
    location: {
      si: 'උඩ මළුව මධ්‍ය මළුව',
      en: 'Uda Maluwa Terrace',
    },
  },
  {
    id: 'summit-bell-ringing',
    src: '/assets/aistudio/Screenshot_20261208-083248_8859aec1.jpg',
    primaryCategory: 'summit',
    categories: ['summit', 'majesty'],
    aspect: 'wide',
    title: {
      si: 'වන්දනා ගමනේ සාම්ප්‍රදායික ඝණ්ටාර නාදය',
      en: 'Ringing the Sacred Summit Bell',
    },
    caption: {
      si: 'කරුණා කළ වාර ගණන සිහිපත් කරමින් උඩ මළුවේ පූජනීය ඝණ්ටාරය නාද කරන වන්දනාකරුවෙක්.',
      en: 'A pilgrim rings the summit bell, a cherished tradition marking each completed ascent to the sacred peak.',
    },
    location: {
      si: 'උඩ මළුව ඝණ්ටාර කුළුණ',
      en: 'Summit Bell Tower',
    },
  },
  {
    id: 'aerial-mist-sanctuary',
    src: '/assets/aistudio/Screenshot_20261208-083044_9a8cbffa.jpg',
    primaryCategory: 'majesty',
    categories: ['majesty', 'clouds'],
    aspect: 'wide',
    title: {
      si: 'ගුවනින් දිස්වන ශ්‍රී පාද මළුව හා මීදුම් වලා',
      en: 'Aerial Panorama Over the Cloud-Kissed Peak',
    },
    caption: {
      si: 'හරිත පැහැ කඳු මුදුන මත පිහිටි උඩ මළුව සහ දෙපසින් ගලා යන මීදුම් වලාකුළු.',
      en: 'An aerial perspective of the summit sanctuary perched above steep emerald ridges and drifting highland mist.',
    },
    location: {
      si: 'සමනල කඳු ශිඛරය',
      en: 'Sri Pada Aerial Ridge',
    },
  },
];
