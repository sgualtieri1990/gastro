import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ScrollNavService } from '../../services/scroll-nav.service';
import { WhatsappChooserService } from '../../services/whatsapp-chooser.service';
import { Header } from './header';

describe('Header Kundenmenü', () => {
  const loggedIn = signal(false);
  const auth = {
    loggedIn,
    ensureLoaded: () => Promise.resolve(),
    logout: jasmine.createSpy('logout').and.callFake(async () => loggedIn.set(false)),
  };

  beforeEach(async () => {
    loggedIn.set(false);
    auth.logout.calls.reset();
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: auth },
        { provide: ScrollNavService, useValue: { isHomeRoute: () => false } },
        { provide: WhatsappChooserService, useValue: { show: () => {} } },
      ],
    }).compileComponents();
  });

  it('zeigt nicht angemeldeten Besuchern den Link zum Kundenbereich', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.account-menu a').getAttribute('href')).toBe('/de/kundenbereich');
    expect(fixture.nativeElement.querySelector('.account-menu button')).toBeNull();
  });

  it('öffnet das Menü und meldet den Kunden ab', async () => {
    loggedIn.set(true);
    const fixture = TestBed.createComponent(Header);
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigateByUrl').and.resolveTo(true);
    fixture.detectChanges();
    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('.account-menu > button');
    trigger.click();
    fixture.detectChanges();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const logout: HTMLButtonElement = fixture.nativeElement.querySelector('.account-menu-panel button');
    expect(logout.textContent?.trim()).toBe('Ausloggen');
    logout.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(auth.logout).toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith('/de');
    expect(fixture.nativeElement.querySelector('.account-menu-panel')).toBeNull();
    expect(fixture.nativeElement.querySelector('.account-menu a')).not.toBeNull();
  });

  it('schließt das Menü mit Escape und bei einem Klick außerhalb', () => {
    loggedIn.set(true);
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    fixture.componentInstance.toggleAccountMenu();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(fixture.componentInstance.accountMenuOpen()).toBeFalse();
    fixture.componentInstance.toggleAccountMenu();
    document.body.click();
    expect(fixture.componentInstance.accountMenuOpen()).toBeFalse();
  });
});