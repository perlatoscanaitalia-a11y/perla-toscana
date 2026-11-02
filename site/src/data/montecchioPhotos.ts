const base = '/images/places/montecchio-vesponi/';

export const montecchioPhotos = {
  hero: {
    file: 'castello-montecchio-vesponi-hero', width: 1600, height: 1000,
    source: 'https://commons.wikimedia.org/wiki/File:Castiglion_fiorentino,_castello_di_montecchio_vesponi,_03.jpg',
    alt: {
      it: 'Veduta ravvicinata del Castello di Montecchio Vesponi con torre centrale e mura merlate sopra gli uliveti',
      en: 'Close view of Montecchio Vesponi Castle with its central tower and crenellated walls above olive groves',
      de: 'Nahansicht der Burg Montecchio Vesponi mit Hauptturm und Zinnenmauern über Olivenhainen'
    }
  },
  walls: {
    file: 'montecchio-vesponi-mura-torri', width: 1600, height: 1144,
    source: 'https://commons.wikimedia.org/wiki/File:Castiglion_fiorentino,_castello_di_montecchio_vesponi,_mura_con_torri_di_guardia_01.jpg',
    alt: {
      it: 'Mura merlate e torri di guardia del Castello di Montecchio Vesponi viste dal giardino interno',
      en: 'Crenellated walls and watchtowers of Montecchio Vesponi Castle seen from the inner garden',
      de: 'Zinnenmauern und Wachtürme der Burg Montecchio Vesponi vom inneren Garten aus gesehen'
    }
  },
  keep: {
    file: 'montecchio-vesponi-mastio-cortile', width: 1600, height: 1067,
    source: 'https://commons.wikimedia.org/wiki/File:Castiglion_fiorentino,_castello_di_montecchio_vesponi,_mastio_con_torre_02.jpg',
    alt: {
      it: 'Mastio e alta torre merlata del Castello di Montecchio Vesponi affacciati sul cortile interno',
      en: 'Keep and tall crenellated tower of Montecchio Vesponi Castle overlooking the inner courtyard',
      de: 'Kernburg und hoher Zinnenturm von Montecchio Vesponi über dem Innenhof'
    }
  }
};

type PhotoKey = keyof typeof montecchioPhotos;
type PhotoLang = 'it' | 'en' | 'de';
export const photoSrc = (key: PhotoKey) => `${base}${montecchioPhotos[key].file}.webp`;
export const photoLinks = (key: PhotoKey) => [
  { label: 'Sailko · Wikimedia Commons', href: montecchioPhotos[key].source, external: true },
  { label: 'CC BY-SA 4.0', href: 'https://creativecommons.org/licenses/by-sa/4.0/', external: true }
];
export function photoSection(key: PhotoKey, lang: PhotoLang) {
  const photo = montecchioPhotos[key];
  const changes = key === 'hero'
    ? { it: 'Ritagliata, ridimensionata e convertita in WebP.', en: 'Cropped, resized and converted to WebP.', de: 'Zugeschnitten, verkleinert und in WebP umgewandelt.' }
    : { it: 'Ridimensionata e convertita in WebP, senza ritaglio.', en: 'Resized and converted to WebP, without cropping.', de: 'Verkleinert und in WebP umgewandelt, ohne Zuschnitt.' };
  return {
    image: {
      src: photoSrc(key),
      webpSrc: `${base}${photo.file}-800.webp 800w, ${photoSrc(key)} 1600w`,
      alt: photo.alt[lang], width: photo.width, height: photo.height
    },
    caption: `${lang === 'en' ? 'Photo' : 'Foto'}: Sailko · Wikimedia Commons · CC BY-SA 4.0. ${changes[lang]}`
  };
}
