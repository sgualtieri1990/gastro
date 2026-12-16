import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LocaleService } from '../services/locale.service';

/** Lässt nur angemeldete Kunden durch, alle anderen landen auf der Anmeldeseite. */
export const authGuard: CanActivateFn = async (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const locale = inject(LocaleService);
  await auth.ensureLoaded();
  const activeLocale =
    route.paramMap.get('lang') ?? route.parent?.paramMap.get('lang') ?? locale.locale();
  return auth.loggedIn() ? true : router.parseUrl(`/${activeLocale}/anmelden`);
};
