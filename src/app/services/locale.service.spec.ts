import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LocaleService } from './locale.service';

describe('LocaleService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('uses German as the default locale and prefixes internal paths', () => {
    const locale = TestBed.inject(LocaleService);
    expect(locale.locale()).toBe('de');
    expect(locale.path('/produktportfolio')).toBe('/de/produktportfolio');
  });

  it('switches locale while preserving the current path, query, and fragment', async () => {
    const locale = TestBed.inject(LocaleService);
    const router = TestBed.inject(Router);
    spyOnProperty(router, 'url', 'get').and.returnValue('/de/produktportfolio?q=gelato#card');
    const navigate = spyOn(router, 'navigateByUrl').and.resolveTo(true);

    await locale.switchTo('it');

    expect(navigate).toHaveBeenCalledWith('/it/produktportfolio?q=gelato#card');
  });
});
