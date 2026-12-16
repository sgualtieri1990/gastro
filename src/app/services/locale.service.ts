import { Injectable, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export type Locale = 'de' | 'it';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly localeState = signal<Locale>('de');

  readonly locale = this.localeState.asReadonly();
  readonly isItalian = computed(() => this.localeState() === 'it');

  constructor() {
    this.syncFromUrl(this.router.url || '/');
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.syncFromUrl(event.urlAfterRedirects);
    });
  }

  path(path: string): string {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (normalized === '/de' || normalized.startsWith('/de/')) {
      return `/${this.locale()}${normalized.slice(3)}`;
    }
    if (normalized === '/it' || normalized.startsWith('/it/')) {
      return `/${this.locale()}${normalized.slice(3)}`;
    }
    return `/${this.locale()}${normalized === '/' ? '' : normalized}`;
  }

  async switchTo(locale: Locale): Promise<void> {
    const current = this.router.url;
    const [path, ...suffix] = current.split(/(?=[?#])/);
    const segments = path.split('/').filter(Boolean);
    if (segments[0] === 'de' || segments[0] === 'it') {
      segments[0] = locale;
    } else {
      segments.unshift(locale);
    }
    await this.router.navigateByUrl(`/${segments.join('/')}${suffix.join('')}`);
  }

  private syncFromUrl(url: string): void {
    const firstSegment = url.split(/[/?#]/).filter(Boolean)[0];
    const locale: Locale = firstSegment === 'it' ? 'it' : 'de';
    this.localeState.set(locale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      this.title.setTitle(
        locale === 'it' ? 'Sicitalia – I sapori del Sud' : 'Sicitalia – So schmeckt der Süden',
      );
      this.meta.updateTag({
        name: 'description',
        content:
          locale === 'it'
            ? 'Sicitalia – Specialità italiane per ristorazione e commercio. Cornetti, cannoli, arancini, Pizzella e molto altro.'
            : 'Sicitalia – Italienischer Genuss für Gastronomie und Feinkosthandel. Cornetti, Cannoli, Arancini, Pizzella und mehr.',
      });
    }
  }
}
