import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, of, timer } from 'rxjs';
import { map, shareReplay, catchError, retry, timeout, tap, startWith } from 'rxjs/operators';
import { CloudinaryItem, GalleryItem } from '../models/sheets.model';
import { GALLERY_SNAPSHOT } from '../data/gallery-snapshot';
import { PORTFOLIO_SEO } from '../data/portfolio-seo';

@Injectable({ providedIn: 'root' })
export class CloudinaryService {
    private http = inject(HttpClient);
    private platform = inject(PLATFORM_ID);
    loading = signal(false);
    error = signal<string | null>(null);
    private gallery$: Observable<GalleryItem[]> | null = null;
    private lastGood = this.mapItems(GALLERY_SNAPSHOT);

    getGallery(): Observable<GalleryItem[]> {
        if (!isPlatformBrowser(this.platform)) return of(this.lastGood);
        if (!this.gallery$) {
            this.loading.set(this.lastGood.length === 0);
            this.error.set(null);
            this.gallery$ = this.http.get<{ items: CloudinaryItem[] } | CloudinaryItem[]>('/api/gallery').pipe(
                timeout(8_000),
                retry({ count: 2, delay: (_, n) => timer(n * 1_000) }),
                map(response => {
                    const source = Array.isArray(response) ? response : response.items;
                    if (!Array.isArray(source)) throw new Error('Invalid gallery response');
                    const items = this.mapItems(source);
                    this.lastGood = items;
                    return items;
                }),
                tap(() => this.loading.set(false)),
                catchError(() => {
                    this.loading.set(false);
                    this.error.set('Kunde inte uppdatera galleriet. Försök igen senare.');
                    this.gallery$ = null;
                    return of(this.lastGood);
                }),
                startWith(this.lastGood),
                shareReplay(1)
            );
        }
        return this.gallery$;
    }
    private mapItems(items: CloudinaryItem[]): GalleryItem[] {
        return items.filter(item => item && item.publicId && item.url).map(item => ({
            publicId:item.publicId,id:item.publicId,title:item.title || 'Tattoo',
            description:item.description || '',category:item.category || item.tags?.[0] || 'Portfolio',
            imageUrl:this.toThumbnail(item.url),fullUrl:item.fullUrl || item.url,createdAt:item.createdAt,tags:item.tags || [],
            seo:PORTFOLIO_SEO[item.publicId]?.url === (item.fullUrl || item.url) ? PORTFOLIO_SEO[item.publicId] : undefined
        }));
    }
    private toThumbnail(url: string): string {
        return url.startsWith("https://res.cloudinary.com/") ? url.replace("/upload/", "/upload/w_600,c_limit,f_auto,q_auto/") : url;
    }

    refresh(): void {
        this.gallery$ = null;
        this.error.set(null);
    }
}
