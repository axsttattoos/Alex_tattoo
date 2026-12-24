import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { Lang, SitePage, CorePage, SITE_PATHS, TranslationService } from './translation.service';
import { TATTOO_STYLES } from '../data/tattoo-styles';
import { ContactInfo } from '../models/sheets.model';

const BASE = 'https://axst.se';

export const PAGE_SEO: Record<Lang, Record<CorePage, {title:string;description:string}>> = {
    sv: {
        home: {title:'Alex Stefani – Tatuerare i Göteborg | AXST Tattoos',description:'Alex Stefani på Unikum Tattoo i Göteborg. Över 12 års erfarenhet av personliga tatueringar: japanskt, blackwork, anime, grafiskt och fineline.'},
        gallery:{title:'Tatueringsgalleri Göteborg | Alex Stefani – AXST Tattoos',description:'Se Alex Stefanis egna tatueringar i japansk stil, blackwork, anime, grafik, fineline, färg och svartgrått. Utforska portfolion i Göteborg.'},
        contact:{title:'Boka tatuering i Göteborg | Alex Stefani – AXST Tattoos',description:'Boka en konsultation med Alex Stefani på Unikum Tattoo, Stigbergstorget 2 i Göteborg. Berätta om ditt personliga tatueringsprojekt.'},
        privacy:{title:'Integritetspolicy | AXST Tattoos',description:'Information om hur AXST Tattoos hanterar personuppgifter och bokningsförfrågningar.'}
    },
    en: {
        home:{title:'Alex Stefani – Tattoo Artist in Gothenburg | AXST Tattoos',description:'Custom tattoo artist Alex Stefani at Unikum Tattoo, Gothenburg, Sweden. Over 12 years of experience in Japanese, blackwork, anime, graphic and fine-line tattoos.'},
        gallery:{title:'Tattoo Portfolio in Gothenburg | Alex Stefani – AXST Tattoos',description:'Explore original Japanese, blackwork, anime, graphic, fine-line, colour and black and grey tattoos by Alex Stefani in Gothenburg, Sweden.'},
        contact:{title:'Book a Tattoo in Gothenburg | Alex Stefani – AXST Tattoos',description:'Request a tattoo consultation with Alex Stefani at Unikum Tattoo, Stigbergstorget 2 in Gothenburg, Sweden. Tell me about your custom tattoo idea.'},
        privacy:{title:'Privacy Policy | AXST Tattoos',description:'How AXST Tattoos handles personal information and booking enquiries.'}
    }
};

@Injectable({ providedIn: 'root' })
export class SeoService {
    private titleService = inject(Title);
    private meta = inject(Meta);
    private document = inject(DOCUMENT);
    private translation = inject(TranslationService);

    apply(lang: Lang, page: SitePage): void {
        const style = TATTOO_STYLES.find(s => 'style:'+s.id === page);
        const config = style ? {
            title: lang === 'sv' ? style.sv+' i Göteborg | Alex Stefani – AXST' : style.en+' in Gothenburg | Alex Stefani – AXST',
            description: lang === 'sv' ? 'Se '+style.sv.toLowerCase()+' av Alex Stefani på Unikum Tattoo i Göteborg. Utforska originalmotiv och boka en konsultation.' : 'Explore '+style.en.toLowerCase()+' by Alex Stefani at Unikum Tattoo in Gothenburg, Sweden. Browse original work and request a consultation.'
        } : PAGE_SEO[lang][page as CorePage];
        const urlFor = (l: Lang,p: SitePage) => BASE + this.translation.path(p,l).replace(/\/?$/, '/');
        const url = urlFor(lang,page);
        this.document.documentElement.lang = lang;
        this.titleService.setTitle(config.title);
        this.meta.updateTag({name:'description',content:config.description});
        this.meta.updateTag({property:'og:title',content:config.title});
        this.meta.updateTag({property:'og:description',content:config.description});
        this.meta.updateTag({property:'og:url',content:url});
        this.meta.updateTag({property:'og:locale',content:lang==='sv'?'sv_SE':'en_GB'});
        this.meta.updateTag({name:'twitter:title',content:config.title});
        this.meta.updateTag({name:'twitter:description',content:config.description});
        this.link('canonical', url);
        this.link('alternate',urlFor('sv',page),'sv');
        this.link('alternate',urlFor('en',page),'en');
        this.link('alternate',urlFor('sv',page),'x-default');
        this.meta.updateTag({name:'robots',content:'index, follow, max-image-preview:large'});
        this.document.getElementById('schema-web-page')?.remove();
        const script = this.document.createElement('script');
        script.id = 'schema-web-page';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
            '@context':'https://schema.org', '@type':(page==='gallery'||style)?'CollectionPage':page==='contact'?'ContactPage':'WebPage',
            '@id':url+'#page', url, name:config.title, description:config.description, inLanguage:lang,
            isPartOf:{'@type':'WebSite','@id':BASE+'/#website',name:'AXST Tattoos',url:BASE+'/'}
        });
        this.document.head.appendChild(script);
    }
    private link(rel: string, href: string, lang?: string): void {
        const selector = lang ? 'link[rel="'+rel+'"][hreflang="'+lang+'"]' : 'link[rel="'+rel+'"]';
        let link = this.document.querySelector<HTMLLinkElement>(selector);
        if (!link) {
            link = this.document.createElement('link');
            link.rel = rel;
            if (lang) link.hreflang = lang;
            this.document.head.appendChild(link);
        }
        link.setAttribute('href', href);
    }
    injectLocalBusiness(contact: ContactInfo): void {
        this.document.getElementById('schema-local-business')?.remove();
        const address = {'@type':'PostalAddress', streetAddress:contact.address || 'Stigbergstorget 2',addressLocality:'Göteborg',postalCode:'414 63',addressCountry:'SE'};
        const schema = {
            '@context':'https://schema.org',
            '@graph': [
                {'@type':'Person','@id':BASE+'/#alex-stefani',name:'Alex Stefani',jobTitle:'Tattoo artist',url:BASE+'/',image:BASE+'/images/Alex-Stefani-tattooer.JPG',
                 workLocation:{'@id':BASE+'/#studio'},sameAs:['https://www.instagram.com/axst_tattoos','https://www.tiktok.com/@axst_tattoos','https://www.unikumtattoo.com/artists/alex/']},
                {'@type':'LocalBusiness','@id':BASE+'/#axst',name:'AXST Tattoos',alternateName:'Alex Tattoo',url:BASE+'/',image:BASE+'/images/Alex-Stefani-tattooer.JPG',
                 description:PAGE_SEO.sv.home.description,telephone:contact.phone,email:contact.email,address,location:{'@id':BASE+'/#studio'},
                 sameAs:['https://www.instagram.com/axst_tattoos','https://www.tiktok.com/@axst_tattoos']},
                {'@type':'Place','@id':BASE+'/#studio',name:'Unikum Tattoo',address},
                {'@type':'WebSite','@id':BASE+'/#website',name:'AXST Tattoos',url:BASE+'/',inLanguage:['sv','en'],publisher:{'@id':BASE+'/#axst'}}
            ]
        };
        const script = this.document.createElement('script');
        script.id = 'schema-local-business';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schema).replace(/</g,'\\u003c');
        this.document.head.appendChild(script);
    }
}
