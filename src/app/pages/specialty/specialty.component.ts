import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslationService } from '../../services/translation.service';
import { CloudinaryService } from '../../services/cloudinary.service';
import { TATTOO_STYLES, matchesStyle, stylePath } from '../../data/tattoo-styles';

@Component({
  selector:'app-specialty',
  standalone:true,
  imports:[RouterLink],
  template: `
  <section class="py-24 min-h-screen bg-brand-black text-white">
    @if (style(); as s) {
      <div class="container mx-auto px-4">
        <a [routerLink]="translation.path('gallery')" class="text-brand-gold text-sm underline underline-offset-4">{{ lang()==='sv'?'Hela portfolion':'Full portfolio' }}</a>
        <div class="max-w-3xl mx-auto text-center mt-10 mb-12">
          <h1 class="text-4xl md:text-6xl font-serif font-bold text-white mb-6">{{ lang()==='sv'?s.sv+' i Göteborg':s.en+' in Gothenburg' }}</h1>
          <p class="text-brand-white/70 text-lg leading-relaxed">{{lang()==='sv'?s.svIntro:s.enIntro}}</p>
          <p class="text-brand-white/60 mt-4">Alex Stefani · Unikum Tattoo · Göteborg, Sweden</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (item of items(); track item.id; let i = $index) {
            <figure class="bg-brand-dark">
              <a [href]="item.fullUrl" target="_blank" rel="noopener noreferrer" class="block aspect-[3/4] overflow-hidden">
                <img [src]="item.imageUrl" [alt]="item.seo?.alt?.[lang()] || item.title" [attr.loading]="i===0?'eager':'lazy'" class="w-full h-full object-cover"/>
              </a>
              <figcaption class="p-4 text-brand-white/80">
                <h2 class="text-lg font-serif text-white">{{ item.seo?.title?.[lang()]||item.title }}</h2>
                <a [routerLink]="translation.path('contact')" [queryParams]="{ref:item.fullUrl}" class="inline-block text-brand-gold text-sm mt-2 underline underline-offset-4">{{lang()==='sv'?'Boka liknande motiv':'Book a similar design'}}</a>
              </figcaption>
            </figure>
          }
        </div>
        <div class="max-w-3xl mx-auto text-center mt-16">
          <h2 class="text-3xl font-serif font-bold mb-4">{{lang()==='sv'?'Planera din tatuering':'Plan your tattoo'}}</h2>
          <p class="text-brand-white/70 leading-relaxed">{{lang()==='sv'?s.svProcess:s.enProcess}}</p>
          <a [routerLink]="translation.path('contact')" class="inline-block mt-8 border border-brand-gold text-brand-gold px-6 py-2 rounded-full hover:bg-brand-gold hover:text-black transition-all uppercase text-sm tracking-wide font-bold">{{lang()==='sv'?'Kontakta mig':'Contact me'}}</a>
        </div>
        <nav class="mt-16 border-t border-brand-gray/20 pt-8" [attr.aria-label]="lang()==='sv'?'Fler tatueringsstilar':'More tattoo styles'">
          <h2 class="text-2xl font-serif mb-4">{{lang()==='sv'?'Fler tatueringsstilar':'More tattoo styles'}}</h2>
          <div class="flex flex-wrap gap-4">
            @for (other of styles; track other.id) {
              @if (other.id!==s.id) { <a [routerLink]="stylePath(other,lang())" class="text-brand-gold underline underline-offset-4">{{other[lang()]}}</a> }
            }
          </div>
        </nav>
      </div>
    }
  </section>
  `
})
export class SpecialtyComponent {
  readonly translation = inject(TranslationService);
  private cloudinary = inject(CloudinaryService);
  readonly lang = this.translation.lang;
  readonly styles = TATTOO_STYLES;
  readonly stylePath = stylePath;
  readonly style = computed(() => this.styles.find(s => 'style:'+s.id === this.translation.page()));
  private gallery = toSignal(this.cloudinary.getGallery(), {initialValue:[]});
  readonly items = computed(() => {
    const s = this.style();
    return s ? this.gallery().filter(item => item.seo && matchesStyle(s,item.seo.terms)) : [];
  });
}
