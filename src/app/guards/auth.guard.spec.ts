import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authGuard } from './auth.guard';
import { LocaleService } from '../services/locale.service';

describe('authGuard', () => {
  it('leitet nicht angemeldete Kunden zur Anmeldung weiter', async () => {
    const redirect = {} as UrlTree;
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: { ensureLoaded: () => Promise.resolve(), loggedIn: () => false } },
        { provide: Router, useValue: { parseUrl: () => redirect } },
        { provide: LocaleService, useValue: { locale: () => 'de' } },
      ],
    });

    const route = { paramMap: { get: () => null }, parent: null };
    const result = await TestBed.runInInjectionContext(() => authGuard(route as never, {} as never));
    expect(result).toBe(redirect);
  });

  it('lässt angemeldete Kunden durch', async () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: { ensureLoaded: () => Promise.resolve(), loggedIn: () => true } },
        { provide: Router, useValue: { parseUrl: () => ({} as UrlTree) } },
        { provide: LocaleService, useValue: { locale: () => 'de' } },
      ],
    });

    const route = { paramMap: { get: () => null }, parent: null };
    const result = await TestBed.runInInjectionContext(() => authGuard(route as never, {} as never));
    expect(result).toBe(true);
  });
});