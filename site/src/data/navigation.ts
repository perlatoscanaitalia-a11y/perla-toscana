import { getBookingUrl } from './siteConfig';
import { workStayPaths } from './workStays';

export const nav = {
  it: [
    { label: 'Home', href: '/it/' },
    { label: 'La Casa', href: '/it/appartamento/' },
    { label: 'Camere', href: '/it/camere-servizi/' },
    { label: 'Galleria', href: '/it/galleria/' },
    { label: 'Come arrivare', href: '/it/posizione/' },
    { label: 'Soggiorni di lavoro', href: workStayPaths.it },
    { label: 'Noleggio auto', href: '/it/noleggio-auto/' },
    { label: 'Cosa fare', href: '/it/cosa-fare/' },
    { label: 'Guide', href: '/guide/' },
    { label: 'Ristoranti', href: '/it/dove-mangiare/' },
    { label: 'FAQ', href: '/it/regole-informazioni/' },
    { label: 'Prenota', href: getBookingUrl('it') }
  ],
  en: [
    { label: 'Home', href: '/en/' },
    { label: 'The House', href: '/en/the-apartment/' },
    { label: 'Rooms', href: '/en/rooms-amenities/' },
    { label: 'Gallery', href: '/en/gallery/' },
    { label: 'How to Get Here', href: '/en/location/' },
    { label: 'Work stays', href: workStayPaths.en },
    { label: 'Car rental', href: '/en/car-rental/' },
    { label: 'Things to Do', href: '/en/what-to-do/' },
    { label: 'Guides', href: '/en/guides/' },
    { label: 'Where to Eat', href: '/en/where-to-eat/' },
    { label: 'FAQ', href: '/en/house-rules-info/' },
    { label: 'Book', href: getBookingUrl('en') }
  ],
  de: [
    { label: 'Startseite', href: '/de/' },
    { label: 'Ausstattung', href: '/de/#ausstattung' },
    { label: 'Lage', href: '/de/#lage' },
    { label: 'Berufliche Aufenthalte', href: workStayPaths.de },
    { label: 'Mietwagen', href: '/de/mietwagen/' },
    { label: 'Reiseführer', href: '/de/reisefuehrer/' },
    { label: 'Reisepläne', href: '/de/reisefuehrer/#reiseplaene-heading' },
    { label: 'Für wen?', href: '/de/#gaeste' },
    { label: 'FAQ', href: '/de/#faq' },
    { label: 'Verfügbarkeit', href: getBookingUrl('de') }
  ]
};

export const footerLinks = {
  it: [
    { label: 'Soggiorni di lavoro', href: workStayPaths.it },
    { label: 'Guide', href: '/guide/' },
    { label: 'Contatti', href: '/it/contatti/' },
    { label: 'Privacy Policy', href: '/it/privacy-policy/' },
    { label: 'Cookie Policy', href: '/it/cookie-policy/' },
    { label: 'Termini e condizioni', href: '/it/termini-condizioni/' },
    { label: 'Informazioni legali / CIN', href: '/it/informazioni-legali/' },
    { label: 'Crediti fotografici', href: '/it/crediti-fotografici/' }
  ],
  en: [
    { label: 'Work stays', href: workStayPaths.en },
    { label: 'Guides', href: '/en/guides/' },
    { label: 'Contact', href: '/en/contact/' },
    { label: 'Privacy Policy', href: '/en/privacy-policy/' },
    { label: 'Cookie Policy', href: '/en/cookie-policy/' },
    { label: 'Terms and Conditions', href: '/en/terms-and-conditions/' },
    { label: 'Legal Information / CIN', href: '/en/legal-information/' },
    { label: 'Photo credits', href: '/en/photo-credits/' }
  ],
  de: [
    { label: 'Berufliche Aufenthalte', href: workStayPaths.de },
    { label: 'Reiseführer', href: '/de/reisefuehrer/' },
    { label: 'Datenschutz (Englisch)', href: '/en/privacy-policy/' },
    { label: 'Cookie-Richtlinie (Englisch)', href: '/en/cookie-policy/' },
    { label: 'Rechtliche Informationen / CIN', href: '/en/legal-information/' },
    { label: 'Bildnachweise', href: '/en/photo-credits/' }
  ]
};

export const guideLinks = {
  it: [
    { label: 'Guida a Firenze', href: '/it/guide/firenze/' },
    { label: 'Guida al Chianti', href: '/it/guide/chianti/' },
    { label: 'Guida a Figline Valdarno', href: '/guide/cosa-vedere-figline-valdarno/' },
    { label: 'Guida al Valdarno', href: '/it/guide/valdarno/' },
    { label: 'Itinerari di 1–3 giorni', href: '/it/itinerari/3-giorni/' }
  ],
  en: [
    { label: 'Florence guide', href: '/en/guides/florence/' },
    { label: 'Chianti guide', href: '/en/guides/chianti/' },
    { label: 'Figline Valdarno guide', href: '/en/guides/figline-valdarno/' },
    { label: 'Valdarno guide', href: '/en/guides/valdarno/' },
    { label: '1–3 day itineraries', href: '/en/itineraries/3-days/' }
  ],
  de: [
    { label: 'Florenz-Reiseführer', href: '/de/reisefuehrer/florenz-sehenswuerdigkeiten/' },
    { label: 'Chianti-Reiseführer', href: '/de/reisefuehrer/chianti-sehenswuerdigkeiten/' },
    { label: 'Figline-Valdarno-Reiseführer', href: '/de/reisefuehrer/figline-valdarno-sehenswuerdigkeiten/' }
  ]
};
