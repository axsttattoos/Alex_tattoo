import { Injectable, inject, signal } from '@angular/core';
import { GoogleSheetsService } from './google-sheets.service';
import { TATTOO_STYLES, stylePath } from '../data/tattoo-styles';
import { CMS_TRANSLATIONS } from '../data/cms-translations';

export type Lang = 'sv' | 'en';
export type CorePage = 'home' | 'gallery' | 'contact' | 'privacy';
export type SitePage = CorePage | `style:${string}`;
export const SITE_PATHS: Record<Lang, Record<CorePage, string>> = {
    sv: { home: '/', gallery: '/galleri', contact: '/kontakt', privacy: '/gdpr' },
    en: { home: '/en', gallery: '/en/gallery', contact: '/en/contact', privacy: '/en/privacy' }
};

// Core labels remain usable if Sheets is temporarily unavailable.
const fallback: Record<string, Record<Lang, string>> = {
    hero_tagline: {sv:'Dark art. Clean lines. Timeless ink.',en:'Dark art. Clean lines. Timeless ink.'},
    nav_home: {sv:'Hem',en:'Home'}, nav_gallery: {sv:'Galleri',en:'Gallery'},
    nav_contact: {sv:'Kontakt',en:'Contact'}, home_cta_contact:{sv:'Kontakta mig',en:'Contact me'},
    home_cta_gallery:{sv:'Se bilder',en:'View work'}, home_view_all:{sv:'Se hela portfolion',en:'View portfolio'},
    home_featured:{sv:'Utvalda verk',en:'Selected work'}, about_title:{sv:'Om mig',en:'About me'},
    about_text:{sv:'Jag skapar personliga tatueringar med fokus på form, kontrast och kroppens anatomi.',en:'I create custom tattoos with a focus on composition, contrast and the natural flow of the body.'},
    gallery_title:{sv:'Galleri',en:'Gallery'}, gallery_subtitle:{sv:'Utforska mina senaste tatueringar och skisser.',en:'Explore my latest tattoos and designs.'},
    gallery_search:{sv:'Sök...',en:'Search...'}, gallery_sort_newest:{sv:'Nyast först',en:'Newest first'},
    gallery_sort_oldest:{sv:'Äldst först',en:'Oldest first'}, gallery_sort_az:{sv:'A–Ö',en:'A–Z'},
    gallery_clear:{sv:'Rensa filter',en:'Clear filters'}, gallery_empty:{sv:'Inga bilder hittades.',en:'No images found.'},
    gallery_instagram:{sv:'Fler tatueringar hittar du på min',en:'Find more tattoos on my'},
    gallery_book:{sv:'Boka liknande motiv',en:'Book a similar design'},
    footer_find:{sv:'Hitta hit',en:'Find the studio'}, footer_hours:{sv:'Öppettider',en:'Opening hours'},
    open_hours:{sv:'Måndag – Fredag 11.00–17.00',en:'Monday – Friday 11:00–17:00'},
    footer_booking_only:{sv:'Endast tidsbokning.',en:'By appointment only.'},
    footer_book:{sv:'Kontakta mig',en:'Contact me'}, footer_copyright:{sv:'Alla rättigheter förbehållna.',en:'All rights reserved.'},
    footer_gdpr_link:{sv:'Integritetspolicy (GDPR)',en:'Privacy policy (GDPR)'},
    contact_subtitle:{sv:"Berätta om ditt tatueringsprojekt så hittar vi ett motiv som passar dig.",en:"Tell me about your tattoo project so we can find a design that suits you."},
    contact_address_label:{sv:"Adress",en:"Address"},
    contact_info_label:{sv:"Kontaktuppgifter",en:"Contact details"},
    contact_booking_note:{sv:"Endast tidsbokning.",en:"By appointment only."},
    contact_send:{sv:"Skicka förfrågan",en:"Send enquiry"},
    contact_sending:{sv:"Skickar…",en:"Sending…"},
    form_name:{sv:"Namn",en:"Name"},
    form_email:{sv:"E-post",en:"Email"},
    form_phone:{sv:"Telefon",en:"Phone"},
    form_placement:{sv:"Placering på kroppen",en:"Placement on the body"},
    form_size:{sv:"Ungefärlig storlek",en:"Approximate size"},
    form_description:{sv:"Beskriv ditt motiv",en:"Describe your tattoo idea"},
    form_inspiration_title:{sv:"Inspirationsbilder",en:"Reference images"},
    form_inspiration_hint:{sv:"Lägg till upp till tre referensbilder eller PDF-filer.",en:"Add up to three reference images or PDF files."},
    form_choose_images:{sv:"Välj bilder",en:"Choose images"},
    form_choose_more:{sv:"Välj fler",en:"Choose more"},
    form_consultation_title:{sv:"Konsultation",en:"Consultation"},
    form_consult_yes:{sv:"Ja, gärna",en:"Yes, please"},
    form_consult_specific:{sv:"Ja, jag föredrar en särskild tid",en:"Yes, I prefer a specific time"},
    form_consult_other:{sv:"Annan tid",en:"Another time"},
    form_consult_no:{sv:"Nej",en:"No"},
    form_age18_label:{sv:"Jag är minst 18 år",en:"I am at least 18 years old"},
    form_gdpr_label:{sv:"Jag godkänner integritetspolicyn",en:"I accept the privacy policy"},
    banner:{sv:'',en:''}
};

@Injectable({ providedIn: 'root' })
export class TranslationService {
    private sheetsService = inject(GoogleSheetsService);
    private translations = signal<Record<string, Record<string, string>>>({});
    lang = signal<Lang>('sv');
    page = signal<SitePage>('home');

    constructor() {
        this.sheetsService.getTranslations().subscribe(data => this.translations.set(data));
    }
    setRoute(lang: Lang, page: SitePage): void {
        this.lang.set(lang);
        this.page.set(page);
    }
    path(page: SitePage = this.page(), lang: Lang = this.lang()): string {
        if (page.startsWith('style:')) {
            const style = TATTOO_STYLES.find(s => 'style:'+s.id === page);
            return style ? stylePath(style,lang) : SITE_PATHS[lang].gallery;
        }
        return SITE_PATHS[lang][page as CorePage];
    }
    t(key: string): string {
        const lang = this.lang();
        const value = this.translations()[key]?.[lang];
        if (key === 'banner') return value || '';
        return value || CMS_TRANSLATIONS[key]?.[lang] || fallback[key]?.[lang] || this.translations()[key]?.['sv'] || key;
    }
}
