import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, HostListener, PLATFORM_ID, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Logo } from '../logo/logo';
import { CONTACT, NAV_LEFT, NAV_RIGHT, NavItem } from '../../data/site-content';
import { AuthService } from '../../services/auth.service';
import { Locale, LocaleService } from '../../services/locale.service';
import { ScrollNavService } from '../../services/scroll-nav.service';
import { WhatsappChooserService } from '../../services/whatsapp-chooser.service';

const HOME_SECTIONS = ['bestseller', 'liefernetz', 'kunde-werden', 'ueber-uns', 'pizzella', 'video-call'] as const;

@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly scrollNav = inject(ScrollNavService);
  private readonly whatsapp = inject(WhatsappChooserService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly auth = inject(AuthService);

  readonly loggedIn = this.auth.loggedIn;
  readonly locale = inject(LocaleService);

  get navLeft(): NavItem[] {
    return this.localizeNav(NAV_LEFT);
  }
  get navRight(): NavItem[] {
    return this.localizeNav(NAV_RIGHT);
  }
  readonly instagram = CONTACT.instagram;
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly accountMenuOpen = signal(false);
  /** Leer = Startseite oben, sonst der Abschnitt unter der Navigationslinie. */
  readonly activeFragment = signal('');
  private homeLock = false;

  get heroMode(): boolean {
    return !this.scrolled();
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      void this.auth.ensureLoaded();
      this.syncActiveSection();
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 50);
    this.syncActiveSection();
  }

  toggleMenu(): void {
    this.menuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  toggleAccountMenu(): void {
    this.accountMenuOpen.update((value) => !value);
  }

  @HostListener('document:click', ['$event'])
  closeAccountMenuOnOutsideClick(event: MouseEvent): void {
    if (!(event.target instanceof Element) || !event.target.closest('.account-menu')) {
      this.accountMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  closeAccountMenu(): void {
    this.accountMenuOpen.set(false);
  }

  async logout(): Promise<void> {
    this.closeAccountMenu();
    this.closeMenu();
    await this.auth.logout();
    await this.router.navigateByUrl(this.locale.path('/'));
  }

  switchLanguage(locale: Locale): void {
    this.closeMenu();
    void this.locale.switchTo(locale);
  }

  localizedPath(path: string): string {
    return this.locale.path(path);
  }

  openWhatsapp(): void {
    this.closeMenu();
    this.whatsapp.show();
  }

  onNavClick(event: Event, item: NavItem): void {
    if (item.external || (!item.fragment && item.path !== '/')) {
      return;
    }

    event.preventDefault();
    this.closeMenu();
    if (!item.fragment && item.path === '/') {
      this.homeLock = true;
      this.activeFragment.set('');
    } else {
      this.homeLock = false;
    }
    this.scrollNav.navigate(item);
  }

  isActive(item: NavItem): boolean {
    const path = this.router.url.replace(/^\/(de|it)(?=\/|$)/, '') .split(/[?#]/)[0] || '/';

    if (this.scrollNav.isHomeRoute()) {
      const current = this.activeFragment();
      if (item.fragment) {
        return item.fragment === current;
      }
      if (item.path === '/') {
        return current === '';
      }
      return false;
    }

    return !item.fragment && (path || '/') === item.path;
  }

  private localizeNav(items: NavItem[]): NavItem[] {
    if (!this.locale.isItalian()) {
      return items;
    }
    const labels: Record<string, string> = {
      Bestseller: 'Più venduti',
      Lieferung: 'Consegne',
      'Kunde werden': 'Diventa cliente',
      Portfolio: 'Portfolio',
      Geschichte: 'La nostra storia',
      'Termin vereinbaren': 'Prenota un appuntamento',
    };
    return items.map((item) => ({ ...item, label: labels[item.label] ?? item.label }));
  }

  private syncActiveSection(): void {
    if (!isPlatformBrowser(this.platformId) || !this.scrollNav.isHomeRoute()) {
      this.activeFragment.set('');
      return;
    }

    if (this.homeLock) {
      if (window.scrollY <= 40) {
        this.homeLock = false;
      }
      this.activeFragment.set('');
      return;
    }

    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;
    const line = header + 140 + 64;
    let current = '';
    for (const id of HOME_SECTIONS) {
      const top = document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      if (top <= line) {
        current = id;
      }
    }
    this.activeFragment.set(current);
  }
}
