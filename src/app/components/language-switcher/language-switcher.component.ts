import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService, Lang } from '../../services/translation.service';

@Component({
    selector: 'app-language-switcher',
    standalone: true,
    imports: [RouterLink],
    template: `
        <div class="flex items-center gap-1 text-sm font-bold tracking-wider">
            <a [routerLink]="path('sv')" queryParamsHandling="preserve"
                [class]="lang() === 'sv'
                    ? 'flex items-center gap-1 text-brand-gold'
                    : 'flex items-center gap-1 text-white/40 hover:text-white transition-colors'">
                <span>🇸🇪</span> SV
            </a>
            <span class="text-white/20">/</span>
            <a [routerLink]="path('en')" queryParamsHandling="preserve"
                [class]="lang() === 'en'
                    ? 'flex items-center gap-1 text-brand-gold'
                    : 'flex items-center gap-1 text-white/40 hover:text-white transition-colors'">
                <span>🇬🇧</span> EN
            </a>
        </div>
    `
})
export class LanguageSwitcherComponent {
    private translationService = inject(TranslationService);
    lang = this.translationService.lang;

    path(lang: Lang): string { return this.translationService.path(undefined, lang); }
}
