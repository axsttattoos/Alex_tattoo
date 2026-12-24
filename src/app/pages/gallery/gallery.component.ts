import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CloudinaryService } from '../../services/cloudinary.service';
import { TranslationService } from '../../services/translation.service';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ChipModule } from 'primeng/chip';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { TATTOO_STYLES, stylePath } from '../../data/tattoo-styles';
import { GalleryItem } from '../../models/sheets.model';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    DropdownModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    ChipModule,
    DialogModule,
    ButtonModule
  ],
  templateUrl: './gallery.component.html',
  styles: [`
    :host ::ng-deep .p-dropdown {
        background: #1e1e1e;
        border-color: #333;
        color: #f5f5f5;
    }
    :host ::ng-deep .p-dropdown-panel {
        background: #1e1e1e;
        border-color: #333;
    }
    :host ::ng-deep .p-dropdown-item {
        color: #f5f5f5;
    }
    :host ::ng-deep .p-dropdown-item:hover {
        background: #333;
    }
    :host ::ng-deep .p-inputtext {
        background: #1e1e1e;
        border-color: #333;
        color: #f5f5f5;
    }
    :host ::ng-deep .p-chip {
        background: #333;
        color: #fff;
    }
    :host ::ng-deep .p-dialog .p-dialog-header,
    :host ::ng-deep .p-dialog .p-dialog-content {
        background: #121212;
        color: #fff;
    }
  `]
})
export class GalleryComponent {
  private cloudinaryService = inject(CloudinaryService);
  private router = inject(Router);
  private translation = inject(TranslationService);

  t = (key: string) => this.translation.t(key);
  path = (page: import('../../services/translation.service').SitePage) => this.translation.path(page);
  lang = this.translation.lang;


  readonly collections = TATTOO_STYLES;
  readonly stylePath = stylePath;
  readonly styles = [
    {sv:'Japanskt och neo-japanskt',en:'Japanese and neo-Japanese',svText:'Kompositioner med tydliga konturer, rytm och motiv som kan anpassas till större ytor, som arm eller ben.',enText:'Strong contours, rhythm and compositions that can follow larger areas such as arms or legs.'},
    {sv:'Blackwork, dark art och ornamentalt',en:'Blackwork, dark art and ornamental',svText:'Svarta ytor och negativt utrymme skapar kontrast; placering och skala formar helheten.',enText:'Solid black and negative space build contrast; placement and scale shape the overall design.'},
    {sv:'Anime, manga och grafiska motiv',en:'Anime, manga and graphic tattoos',svText:'Illustrativa linjer och grafiska former som kan tolkas till ett personligt originalmotiv.',enText:'Illustrative lines and graphic shapes interpreted as a personal original design.'},
    {sv:'Fineline och texttatuering',en:'Fine-line and lettering',svText:'Linjebredd, bokstavsform och läsbarhet är viktiga när vi diskuterar ett mindre eller detaljerat motiv.',enText:'Line weight, letterform and legibility matter when discussing a small or detailed design.'},
    {sv:'Svartgrått och färg',en:'Black and grey and colour',svText:'Ton, skuggning och färgkontrast används för att skapa djup och ett uttryck som passar motivet.',enText:'Tone, shading and colour contrast create depth and an expression suited to the design.'},
    {sv:'Neo-traditionella motiv',en:'Neo-traditional tattoos',svText:'Tydliga silhuetter, dekorativa detaljer och dynamisk form som anpassas efter kroppen.',enText:'Distinct silhouettes, decorative details and dynamic shapes adapted to the body.'}
  ];

  // Service state
  error = this.cloudinaryService.error;
  loading = this.cloudinaryService.loading;

  // Data Signals
  galleryItems = toSignal(this.cloudinaryService.getGallery(), { initialValue: [] });

  // Filter Signals
  searchQuery = signal('');
  activeTags = signal<string[]>([]);
  selectedSort = signal<string>('newest');

  // UI State
  selectedImage = signal<GalleryItem | null>(null);
  dialogVisible = signal(false);

  sortOptions = computed(() => [
    { label: this.t('gallery_sort_newest'), value: 'newest' },
    { label: this.t('gallery_sort_oldest'), value: 'oldest' },
    { label: this.t('gallery_sort_az'), value: 'az' }
  ]);

  // Computed: Extract unique tags from all items
  allTags = computed(() => {
    const items = this.galleryItems();
    const tags = new Set<string>();
    items.forEach(item => {
      item.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  });

  // Computed Filtered Items
  filteredItems = computed(() => {
    let items = [...this.galleryItems()];
    const query = this.searchQuery().toLowerCase();
    const activeTags = this.activeTags();
    const sort = this.selectedSort();

    // Filter by Search
    if (query) {
      items = items.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.tags || []).some(tag => tag.toLowerCase().includes(query)) ||
        (item.seo && [item.seo.title.sv, item.seo.title.en, item.seo.alt.sv, item.seo.alt.en, ...item.seo.terms].some(term => term.toLowerCase().includes(query)))
      );
    }

    // Filter by Tags (OR logic)
    if (activeTags.length > 0) {
      items = items.filter(item =>
        (item.tags || []).some(tag => activeTags.includes(tag))
      );
    }

    // Sort
    items.sort((a, b) => {
      if (sort === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sort === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sort === 'az') return (a.seo?.title[this.lang()] || a.title).localeCompare(b.seo?.title[this.lang()] || b.title, this.lang());
      return 0;
    });

    return items;
  });

  toggleTag(tag: string) {
    this.activeTags.update(tags => {
      if (tags.includes(tag)) {
        return tags.filter(t => t !== tag);
      } else {
        return [...tags, tag];
      }
    });
  }

  isTagActive(tag: string): boolean {
    return this.activeTags().includes(tag);
  }

  openLightbox(item: GalleryItem) {
    this.selectedImage.set(item);
    this.dialogVisible.set(true);
  }

  bookSimilar(item: GalleryItem) {
    this.dialogVisible.set(false);
    this.router.navigate([this.translation.path('contact')], { queryParams: { ref: item.fullUrl } });
  }
}
