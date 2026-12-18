import { AfterViewInit, Component, ElementRef, inject, viewChild } from '@angular/core';
import { LocaleService } from '../../services/locale.service';

declare const Cal: {
  ns: { kundenberatung: (action: string, options: object) => void };
};

@Component({
  selector: 'app-video-call-booking',
  templateUrl: './video-call-booking.html',
  styleUrl: './video-call-booking.css',
})
export class VideoCallBooking implements AfterViewInit {
  readonly locale = inject(LocaleService);
  readonly calendar = viewChild.required<ElementRef<HTMLElement>>('calendar');

  ngAfterViewInit(): void {
    Cal.ns.kundenberatung('inline', {
      elementOrSelector: this.calendar().nativeElement,
      config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
      calLink: 'carmelo-marotta-sicitalia-us8yq6/kundenberatung',
    });
  }
}
