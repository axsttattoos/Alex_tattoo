import { inject } from '@angular/core';
import { Routes, Route } from '@angular/router';
import { Lang, SitePage, TranslationService } from './services/translation.service';
import { TATTOO_STYLES, stylePath } from './data/tattoo-styles';
import { SeoService } from './services/seo.service';

function localized(path: string, loadComponent: Route['loadComponent'], lang: Lang, page: SitePage): Route {
    return {path, loadComponent, resolve: {locale: () => {
        inject(TranslationService).setRoute(lang,page);
        inject(SeoService).apply(lang,page);
        return lang;
    }}};
}
export const routes: Routes = [
    localized('', () => import('./pages/home/home.component').then(m => m.HomeComponent), 'sv', 'home'),
    localized('galleri', () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent), 'sv', 'gallery'),
    localized('kontakt', () => import('./pages/contact/contact.component').then(m => m.ContactComponent), 'sv', 'contact'),
    localized('gdpr', () => import('./pages/gdpr/gdpr.component').then(m => m.GdprComponent), 'sv', 'privacy'),
    localized('en', () => import('./pages/home/home.component').then(m => m.HomeComponent), 'en', 'home'),
    localized('en/gallery', () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent), 'en', 'gallery'),
    localized('en/contact', () => import('./pages/contact/contact.component').then(m => m.ContactComponent), 'en', 'contact'),
    localized('en/privacy', () => import('./pages/gdpr/gdpr.component').then(m => m.GdprComponent), 'en', 'privacy'),
    ...TATTOO_STYLES.flatMap(style => (['sv','en'] as const).map(lang =>
        localized(stylePath(style,lang).slice(1), () => import('./pages/specialty/specialty.component').then(m => m.SpecialtyComponent), lang, ('style:'+style.id) as SitePage)
    )),
    { path: 'gallery', redirectTo: 'galleri', pathMatch: 'full' },
    { path: 'contact', redirectTo: 'kontakt', pathMatch: 'full' },
    { path: '**', redirectTo: '' }
];
