import { AfterViewInit, Component, HostListener, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { YoutubeEmbed } from '../../components/youtube-embed/youtube-embed';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogReader } from '../../components/catalog-reader/catalog-reader';
import { GermanyNetwork } from '../../components/germany-network/germany-network';
import { KeywordTypewriter } from '../../components/keyword-typewriter/keyword-typewriter';
import { VideoCallBooking } from '../../components/video-call-booking/video-call-booking';
import { WineSelect } from '../../components/wine-select/wine-select';
import { CountUpDirective } from '../../directives/count-up.directive';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import {
  HERO_KEYWORDS,
  B2B_BENEFITS,
  CONTACT,
  DOWNLOADS,
  HOME_STATS,
  IMAGES,
  KING_PRODUCTS,
  PIZZELLA,
  SUPPLY_STEPS,
  TARGET_GROUPS,
} from '../../data/site-content';
import { PORTFOLIO_PRODUCTS } from '../../data/portfolio-catalog';
import { AuthFailure, AuthService, Profile, authErrorMessage } from '../../services/auth.service';
import { ProductInterestService } from '../../services/product-interest.service';
import { ScrollNavService } from '../../services/scroll-nav.service';
import { WhatsappChooserService } from '../../services/whatsapp-chooser.service';
import { LocaleService } from '../../services/locale.service';

const FRAGMENT_SCROLL: Record<string, ScrollLogicalPosition> = {
  sortiment: 'start',
  geschaeftsfuehrer: 'start',
  'ueber-uns': 'start',
};

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    RouterLink,
    KeywordTypewriter,
    YoutubeEmbed,
    ScrollRevealDirective,
    CountUpDirective,
    GermanyNetwork,
    CatalogReader,
    VideoCallBooking,
    WineSelect,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  private readonly route = inject(ActivatedRoute);
  private readonly scrollNav = inject(ScrollNavService);
  private readonly interest = inject(ProductInterestService);
  private readonly whatsapp = inject(WhatsappChooserService);
  private readonly auth = inject(AuthService);
  readonly locale = inject(LocaleService);
  readonly demo = this.auth.demo;

  readonly contact = CONTACT;
  get downloads() {
    if (!this.locale.isItalian()) return DOWNLOADS;
    const titles: Record<string, string> = {
      'praesentation-sicitalia.pdf': 'Presentazione Sicitalia',
      'bindi-katalog.pdf': 'Catalogo Bindi',
      'pizzella-katalog.pdf': 'Catalogo Pizzella',
      'bindi-gelantine.pdf': 'Elenco articoli Bindi: gelatina',
      'bindi-alkoholfrei.pdf': 'Elenco articoli Bindi: senza alcol',
      'pasticceria-konditorei.pdf': 'Pasticceria',
      'arancini-siciliani.pdf': 'Arancini siciliani',
      'streetfood.pdf': 'Street food',
      'gelateria-eisdiele.pdf': 'Gelateria',
      'cannoli-siciliani.pdf': 'Cannoli siciliani',
    };
    return DOWNLOADS.map((item) => ({ ...item, title: titles[item.file] ?? item.title }));
  }
  readonly images = IMAGES;
  get heroKeywords(): string[] {
    return this.locale.isItalian()
      ? [
          'Importazione, magazzino e distribuzione in un unico servizio',
          'Fornitore B2B per ristorazione e commercio',
          'Il primo fornitore in Germania di arancini, cannoli e cornetti',
        ]
      : HERO_KEYWORDS;
  }
  get kings() {
    if (!this.locale.isItalian()) {
      return KING_PRODUCTS;
    }
    const copy = [
      {
        tagline: 'La star della colazione',
        description: 'Friabili, soffici e dorati: cornetti italiani che rendono speciale la colazione e il bancone del tuo bar.',
        facts: ['Pronti in pochi minuti', 'Classici e farciti', 'Ottimo margine al mattino'],
      },
      {
        tagline: 'L’originale siciliano',
        description: 'Guscio croccante e cremosa ricotta o pistacchio: il classico dessert siciliano, pronto da servire.',
        facts: ['Ricotta e pistacchio', 'Pronti da servire', 'Dessert bestseller'],
      },
      {
        tagline: 'Leggenda dello street food',
        description: 'Croccanti e farciti con ragù e piselli: la specialità di riso siciliana per bistrot, snack bar e cucina calda.',
        facts: ['18 min. a 210 °C', 'Disponibili surgelati', 'Snack bestseller'],
      },
    ];
    return KING_PRODUCTS.map((product, index) => ({ ...product, ...copy[index] }));
  }
  readonly previewProducts = PORTFOLIO_PRODUCTS.slice(0, 10);
  get pizzella() {
    return this.locale.isItalian()
      ? {
          ...PIZZELLA,
          badge: 'Il sistema Pizzella',
          description: 'Pizzella è realizzata secondo rigorose regole artigianali, utilizzando solo farine selezionate e ingredienti di alta qualità.',
          benefits: ['Un prodotto esclusivo Sicitalia', 'Facile e veloce da preparare', 'Qualità costante'],
        }
      : PIZZELLA;
  }
  get b2bBenefits() {
    if (!this.locale.isItalian()) return B2B_BENEFITS;
    return [
      { title: 'Catalogo digitale', desc: 'Tutti i prodotti con immagini, confezioni e preparazione, sempre a portata di mano.' },
      { title: 'Listino prezzi esclusivo', desc: 'Le tue condizioni in un unico posto, riservate ai clienti registrati.' },
      { title: 'Consegne in tutta la Germania', desc: 'Surgelati e affidabili, direttamente alla tua attività.' },
      { title: 'Novità in anteprima', desc: 'Nuovi prodotti, promozioni ed esclusive Pizzella prima di tutti.' },
    ];
  }
  get stats() {
    if (!this.locale.isItalian()) return HOME_STATS;
    return HOME_STATS.map((stat, index) => ({
      ...stat,
      prefix: index === 0 ? 'dal ' : stat.prefix,
      label: ['Attivi sul mercato', 'Clienti tra ristorazione e commercio', 'Regioni servite', 'Autenticamente italiani'][index],
    }));
  }
  get supplySteps() {
    if (!this.locale.isItalian()) return SUPPLY_STEPS;
    return [
      { step: '01', title: 'Importazione', desc: 'Direttamente da produttori selezionati in Sicilia, Campania e in tutto il Sud Italia.' },
      { step: '02', title: 'Magazzino', desc: 'Conservati surgelati a Duisburg, con catena del freddo continua e pronti per la consegna.' },
      { step: '03', title: 'Distribuzione', desc: 'Consegne affidabili e surgelate in tutta la Germania, direttamente alla tua attività.' },
    ];
  }
  get targetGroups() {
    if (!this.locale.isItalian()) return TARGET_GROUPS;
    const titles = ['Ristorazione', 'Panifici', 'Caffè e bar', 'Gelaterie', 'Commercio'];
    const descriptions = [
      'Ristoranti, pizzerie e bistrot: pronti da servire in pochi minuti.',
      'Cornetti e pasticceria per il bancone del mattino.',
      'Dolci e snack perfetti con un espresso.',
      'Gelato premium e dessert per ogni stagione.',
      'Specialità autentiche per gastronomie e negozi alimentari.',
    ];
    return TARGET_GROUPS.map((group, index) => ({ ...group, title: titles[index], desc: descriptions[index] }));
  }
  get introPoints() {
    if (this.locale.isItalian()) {
      return [
        'Pronti da servire: in pochi minuti in tavola',
        'Meno sprechi e più controllo sui costi',
        'Più efficienza, con lo stesso team',
        'Autentico gusto italiano, sempre costante',
        'Servizio più rapido e clienti più soddisfatti',
      ];
    }
    return [
    'Fertig zum Servieren – in wenigen Minuten auf dem Teller',
    'Weniger Verschwendung, mehr Kontrolle über deine Kosten',
    'Mehr Effizienz – mit demselben Team',
    'Echter italienischer Geschmack, der jedes Mal gleich schmeckt',
    'Schneller Service und glücklichere Gäste',
    ];
  }
  get timeline() {
    if (this.locale.isItalian()) {
      return [
        {
          year: '2009',
          title: 'Gli inizi',
          before: 'Sicitalia è nata nel 2009 e da allora ha servito migliaia di clienti. Come uno dei fornitori di specialità del Sud Italia più apprezzati in Germania, offriamo prodotti di qualità pensati per ristoranti, panifici, caffè e gelaterie che desiderano proporre ',
          emphasis: 'prodotti autentici e originali italiani',
          after: '.',
        },
        {
          year: 'Da allora',
          title: 'La dolce vita',
          before: 'Questa espressione rappresenta la serenità e la capacità di godersi il momento dopo il lavoro. Con i prodotti Sicitalia portiamo in tavola, da italiani, i momenti di piacere che ci sono mancati a lungo in Germania e promuoviamo la cultura italiana dello snack e della pasticceria.',
          emphasis: '',
          after: '',
        },
        {
          year: 'Oggi',
          title: 'La nostra missione',
          before: 'I nostri prodotti si preparano rapidamente anche nella cucina più piccola. Senza competenze specialistiche, senza sprechi e con costi precisi per il ristoratore, mantenendo sempre una qualità costante.',
          emphasis: '',
          after: '',
        },
      ];
    }
    return [
    {
      year: '2009',
      title: 'Der Anfang',
      before:
        'Sicitalia gibt es seit 2009 und hat bis heute tausende Kunden beliefert. Als einer der erfolgreichsten Lieferanten Süditaliens in Deutschland bieten wir hochwertige Spezialitäten, die speziell für Gastronomiebetriebe, Bäckereien, Cafés und Eisdielen konzipiert sind, die ',
      emphasis: 'authentische und original italienische Produkte',
      after: ' anbieten möchten.',
    },
    {
      year: 'Seither',
      title: 'La dolce Vita',
      before:
        'Dieser Ausdruck steht für Gelassenheit und die Fähigkeit, den Moment nach getaner Arbeit zu genießen. Mit Produkten von Sicitalia liefern wir als gebürtige ItalienerInnen die Genussmomente, nach denen wir uns lange Zeit in Deutschland gesehnt haben – und fördern die italienische Snack- und Konditoreikultur auf ein neues Level.',
      emphasis: '',
      after: '',
    },
    {
      year: 'Heute',
      title: 'Unsere Mission',
      before:
        'Selbst in der kleinsten Küche können unsere Produkte schnell zubereitet werden. Ganz ohne Fachwissen, ohne Schwund und mit präziser Kalkulationsgrundlage für den Gastronomen – und das in einer immer gleichbleibenden Qualität.',
      emphasis: '',
      after: '',
    },
    ];
  }
  readonly pizzellaIndex = DOWNLOADS.findIndex((item) => item.file === PIZZELLA.catalogFile);
  readonly selectedProducts = this.interest.selectedProducts;
  get positions() {
    if (this.locale.isItalian()) {
      return ['Titolare / Amministratore', 'Socio', 'Chef / Responsabile ordini (cucina)', 'Acquisti / Pianificazione', 'Assistente alla direzione', 'Amministrazione contabile'];
    }
    return [
    'Inhaber/Geschäftsführer',
    'Mitinhaber',
    'Chefkoch/Verantwortlicher Bestellungen (Küchenteam)',
    'Einkäufer/Disponent',
    'Assistenz Geschäftsleitung',
    'Finanzbuchhaltung',
    ];
  }
  get businessTypes() {
    if (this.locale.isItalian()) return ['Caffè-bar', 'Gelateria', 'Pasticceria', 'Ristorante', 'Gastronomia', 'Hotel', 'Altro'];
    return [
    'Café-Bar',
    'Eisdiele',
    'Konditorei',
    'Restaurant',
    'Feinkost',
    'Hotel',
    'Sonstiges',
    ];
  }
  get legalForms() {
    if (this.locale.isItalian()) return ['Società di persone / Ditta individuale', 'Società a responsabilità limitata (GmbH)', 'Altro (indicare nella ragione sociale)'];
    return [
    'Personengesellschaft / Einzelunternehmer',
    'GmbH',
    'Sonstige (Bitte im Firmennamen eintragen)',
    ];
  }
  get deliveryStarts() {
    return this.locale.isItalian() ? ['Subito', 'Tra 1–2 settimane', 'Il prossimo mese', 'Da definire'] : ['Sofort', 'In 1–2 Wochen', 'Im nächsten Monat', 'Noch offen'];
  }
  get formSteps() {
    return this.locale.isItalian()
      ? [{ id: 'betrieb', label: 'Attività' }, { id: 'adresse', label: 'Indirizzo' }, { id: 'kontakt', label: 'Contatti' }, { id: 'abschluss', label: 'Conferma' }]
      : [
    { id: 'betrieb', label: 'Betrieb' },
    { id: 'adresse', label: 'Adresse' },
    { id: 'kontakt', label: 'Kontakt' },
    { id: 'abschluss', label: 'Abschluss' },
        ];
  }

  readonly scrollProgress = signal(0);

  activeCatalogIndex: number | null = null;
  firstName = '';
  lastName = '';
  position = '';
  company = '';
  businessType = '';
  legalForm = '';
  street = '';
  houseNumber = '';
  zip = '';
  city = '';
  email = '';
  billingEmail = '';
  phone = '';
  phoneAlt = '';
  contactEmail = false;
  contactLandline = false;
  contactMobile = false;
  contactWhatsapp = false;
  vatId = '';
  deliveryStart = '';
  productInterest = '';
  differentDelivery = false;
  deliveryStreet = '';
  deliveryHouseNumber = '';
  deliveryZip = '';
  deliveryCity = '';
  differentBilling = false;
  billingStreet = '';
  billingHouseNumber = '';
  billingZip = '';
  billingCity = '';
  password = '';
  passwordRepeat = '';
  showPassword = false;
  consent = false;
  submitted = false;
  submitting = false;
  submitError = '';
  formStep = 0;

  readonly minPasswordLength = 10;

  tr(german: string, italian: string): string {
    return this.locale.isItalian() ? italian : german;
  }

  get passwordValid(): boolean {
    return this.password.length >= this.minPasswordLength;
  }

  get passwordsMatch(): boolean {
    return this.password === this.passwordRepeat;
  }

  get emailValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim());
  }

  get contactChosen(): boolean {
    return this.contactEmail || this.contactLandline || this.contactMobile || this.contactWhatsapp;
  }

  get progressPercent(): number {
    return (this.formStep / (this.formSteps.length - 1)) * 100;
  }

  isStepValid(step = this.formStep): boolean {
    const deliveryReady =
      !this.differentDelivery ||
      !!(this.deliveryStreet.trim() && this.deliveryHouseNumber.trim() && this.deliveryZip.trim() && this.deliveryCity.trim());
    const billingReady =
      !this.differentBilling ||
      !!(this.billingStreet.trim() && this.billingHouseNumber.trim() && this.billingZip.trim() && this.billingCity.trim());

    if (step === 0) {
      return !!(
        this.firstName.trim() &&
        this.lastName.trim() &&
        this.position &&
        this.company.trim() &&
        this.businessType &&
        this.legalForm
      );
    }
    if (step === 1) {
      return !!(this.street.trim() && this.houseNumber.trim() && this.zip.trim() && this.city.trim() && deliveryReady && billingReady);
    }
    if (step === 2) {
      return !!(
        this.emailValid &&
        this.passwordValid &&
        this.passwordsMatch &&
        this.billingEmail.trim() &&
        this.phone.trim() &&
        this.contactChosen
      );
    }
    return !!(this.vatId.trim() && this.consent);
  }

  canOpenStep(index: number): boolean {
    if (index <= this.formStep) {
      return true;
    }
    for (let i = 0; i < index; i++) {
      if (!this.isStepValid(i)) {
        return false;
      }
    }
    return true;
  }

  goToStep(index: number): void {
    if (!this.canOpenStep(index) || index === this.formStep) {
      return;
    }
    this.formStep = index;
    this.scrollFormIntoView();
  }

  nextStep(): void {
    if (this.formStep >= this.formSteps.length - 1 || !this.isStepValid()) {
      return;
    }
    this.formStep++;
    this.scrollFormIntoView();
  }

  prevStep(): void {
    if (this.formStep === 0) {
      return;
    }
    this.formStep--;
    this.scrollFormIntoView();
  }

  private scrollFormIntoView(): void {
    requestAnimationFrame(() => {
      document.getElementById('b2b-stepper')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  get formReady(): boolean {
    return this.formSteps.every((_, index) => this.isStepValid(index));
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress.set(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
  }

  openCatalog(index: number): void {
    this.activeCatalogIndex = index;
  }

  openWhatsapp(): void {
    this.whatsapp.show();
  }

  async submitRegistration(): Promise<void> {
    if (!this.formReady || this.submitting) {
      return;
    }
    this.submitting = true;
    this.submitError = '';

    const profile: Profile = {
      position: this.position,
      businessType: this.businessType,
      legalForm: this.legalForm,
      street: this.street,
      houseNumber: this.houseNumber,
      zip: this.zip,
      city: this.city,
      billingEmail: this.billingEmail,
      phone: this.phone,
      phoneAlt: this.phoneAlt,
      vatId: this.vatId,
      deliveryStart: this.deliveryStart,
      productInterest: this.productInterest,
      contactVia: [
        this.contactEmail ? 'E-Mail' : '',
        this.contactLandline ? 'Festnetz' : '',
        this.contactMobile ? 'Handy' : '',
        this.contactWhatsapp ? 'WhatsApp' : '',
      ].filter(Boolean),
    };
    if (this.differentDelivery) {
      Object.assign(profile, {
        deliveryStreet: this.deliveryStreet,
        deliveryHouseNumber: this.deliveryHouseNumber,
        deliveryZip: this.deliveryZip,
        deliveryCity: this.deliveryCity,
      });
    }
    if (this.differentBilling) {
      Object.assign(profile, {
        billingStreet: this.billingStreet,
        billingHouseNumber: this.billingHouseNumber,
        billingZip: this.billingZip,
        billingCity: this.billingCity,
      });
    }

    try {
      await this.auth.register({
        email: this.email.trim(),
        password: this.password,
        firstName: this.firstName,
        lastName: this.lastName,
        company: this.company,
        consent: true,
        profile,
      });
      this.password = '';
      this.passwordRepeat = '';
      this.submitted = true;
      this.interest.clear();
    } catch (error) {
      this.submitError = authErrorMessage(
        error instanceof AuthFailure ? error.code : 'server_error',
        this.locale.locale(),
      );
    } finally {
      this.submitting = false;
    }
  }

  ngAfterViewInit(): void {
    const inquiry = this.interest.buildInquiryText();
    if (inquiry) {
      this.productInterest = inquiry;
    }

    this.route.fragment.subscribe((fragment) => {
      if (!fragment) {
        return;
      }

      requestAnimationFrame(() => {
        this.scrollNav.scrollTo(fragment, FRAGMENT_SCROLL[fragment] ?? 'start');
      });
    });
  }

  scrollTo(event: Event, fragment: string): void {
    event.preventDefault();
    this.scrollNav.goHomeAndScroll(fragment, FRAGMENT_SCROLL[fragment] ?? 'start');
  }
}
