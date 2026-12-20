import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { CONTACT, LEGAL_LINKS } from '../../data/site-content';
import { ConsentService } from '../../services/consent.service';
import { WhatsappChooserService } from '../../services/whatsapp-chooser.service';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-footer',
  imports: [FormsModule, RouterLink, ScrollRevealDirective],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  private readonly whatsapp = inject(WhatsappChooserService);
  private readonly cookieConsent = inject(ConsentService);
  readonly locale = inject(LocaleService);

  readonly contact = CONTACT;
  readonly legalLinks = LEGAL_LINKS;
  readonly currentYear = new Date().getFullYear();

  email = '';
  consent = false;
  submitted = false;

  localizedPath(path: string): string {
    return this.locale.path(path);
  }

  localizedLegalLabel(label: string): string {
    if (!this.locale.isItalian()) {
      return label;
    }
    const labels: Record<string, string> = {
      'Impressum': 'Note legali',
      'Technische Datenblätter (TDB) erhalten': 'Richiedi le schede tecniche (TDB)',
      'Datenschutzerklärung': 'Informativa sulla privacy',
      'Barrierefreiheitserklärung': 'Dichiarazione di accessibilità',
      'Versandrichtlinie': 'Politica di spedizione',
      'Allgemeine Geschäftsbedingungen': 'Termini e condizioni',
      'Rückerstattungsrichtlinie': 'Politica di rimborso',
    };
    return labels[label] ?? label;
  }

  onSubmit(): void {
    if (this.email && this.consent) {
      this.submitted = true;
    }
  }

  openCookieSettings(event: Event): void {
    event.preventDefault();
    this.cookieConsent.openSettings();
  }

  openWhatsapp(event: Event): void {
    event.preventDefault();
    this.whatsapp.show();
  }
}
