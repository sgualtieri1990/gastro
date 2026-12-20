import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageHero } from '../../components/page-hero/page-hero';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { LEGAL_DOCS, LEGAL_DOCS_IT, LegalDoc } from '../../data/legal-content';
import { CONTACT, IMAGES } from '../../data/site-content';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-legal',
  imports: [PageHero, ScrollRevealDirective],
  templateUrl: './legal.html',
  styleUrl: './legal.css',
})
export class Legal {
  private readonly route = inject(ActivatedRoute);
  readonly germanTitle = this.route.snapshot.data['title'] as string;
  readonly locale = inject(LocaleService);
  get title(): string {
    if (!this.locale.isItalian()) return this.germanTitle;
    const titles: Record<string, string> = {
      Impressum: 'Note legali',
      'Technische Datenblätter (TDB) erhalten': 'Richiedi le schede tecniche (TDS)',
      Datenschutzerklärung: 'Informativa sulla privacy',
      Barrierefreiheitserklärung: 'Dichiarazione di accessibilità',
      Versandrichtlinie: 'Politica di spedizione',
      'Allgemeine Geschäftsbedingungen': 'Termini e condizioni generali',
      Rückerstattungsrichtlinie: 'Politica di rimborso',
    };
    return titles[this.germanTitle] ?? this.germanTitle;
  }
  private readonly docKey = this.route.snapshot.data['doc'] as string;
  /** Inhalt aus `legal-content.ts`; fehlt er, wird der Platzhalter angezeigt. */
  get doc(): LegalDoc | null {
    const docs = this.locale.isItalian() ? LEGAL_DOCS_IT : LEGAL_DOCS;
    return docs[this.docKey] ?? null;
  }
  readonly contact = CONTACT;
  readonly images = IMAGES;
}
