import { Component, inject } from '@angular/core';
import { PageHero } from '../../components/page-hero/page-hero';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { CONTACT, IMAGES, JOB_OPENINGS } from '../../data/site-content';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-karriere',
  imports: [PageHero, ScrollRevealDirective],
  templateUrl: './karriere.html',
  styleUrl: './karriere.css',
})
export class Karriere {
  readonly contact = CONTACT;
  readonly images = IMAGES;
  readonly locale = inject(LocaleService);
  get jobs() {
    if (!this.locale.isItalian()) return JOB_OPENINGS;
    return [
      {
        ...JOB_OPENINGS[0],
        title: 'Commerciale per ristorazione (m/f/d)',
        type: 'Tempo pieno',
        start: 'Da subito',
        description: 'Porti il gusto italiano direttamente a ristoratori e commercianti, con consulenza efficace e relazioni durature.',
        tasks: ['Gestione e sviluppo della clientela esistente nel settore della ristorazione', 'Presentazione del nostro assortimento presso i clienti e alle fiere', 'Stretta collaborazione con il team interno e la logistica'],
        profile: ['Esperienza commerciale nel settore alimentare o della ristorazione', 'Passione per i prodotti italiani e la buona cucina', 'Disponibilità a viaggiare in NRW e nelle regioni limitrofe'],
      },
      {
        ...JOB_OPENINGS[1],
        title: 'Magazzino e preparazione ordini (m/f/d)',
        type: 'Tempo pieno',
        start: 'Da subito',
        description: 'Nel nostro magazzino di Duisburg ti assicuri che cornetti, cannoli e arancini arrivino puntualmente ai clienti.',
        tasks: ['Ricezione, controllo e stoccaggio della merce', 'Preparazione degli ordini e delle spedizioni', 'Supporto all’inventario e al controllo qualità'],
        profile: ['Preferibile esperienza in magazzino o logistica', 'Metodo di lavoro preciso e affidabile', 'Capacità di lavorare in squadra e buona resistenza fisica'],
      },
      {
        ...JOB_OPENINGS[2],
        title: 'Marketing e social media (m/f/d)',
        type: 'Part-time (20–30 ore)',
        start: 'Da concordare',
        description: 'Racconti la storia di Sicitalia su Instagram, nelle newsletter e sul nostro sito: in modo autentico e vicino ai prodotti.',
        tasks: ['Pianificazione e realizzazione di contenuti social', 'Supporto per newsletter, sito web e campagne', 'Coordinamento con la direzione e il team commerciale'],
        profile: ['Esperienza in social media, contenuti o marketing', 'Sensibilità per il food, la ristorazione e lo storytelling visivo', 'Buona conoscenza del tedesco; l’italiano è un plus'],
      },
    ];
  }

  applyLink(title: string): string {
    const subject = encodeURIComponent(`${this.locale.isItalian() ? 'Candidatura' : 'Bewerbung'}: ${title}`);
    return `mailto:${CONTACT.email}?subject=${subject}`;
  }
}
