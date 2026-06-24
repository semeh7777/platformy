import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { BookingModalComponent } from './shared/components/booking-modal/booking-modal.component';
import { ThemeService } from './core/services/theme.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BookingModalComponent],
  template: `
    <app-navbar />
    <main id="main-content" role="main">
      <router-outlet />
    </main>
    <app-footer />
    <app-booking-modal />
  `,
  styles: [`
    main {
      min-height: calc(100vh - 72px);
    }
  `]
})
export class AppComponent implements OnInit {
  private readonly themeService = inject(ThemeService);
  private readonly translateService = inject(TranslateService);

  constructor() {
    this.translateService.addLangs(['ar', 'fr', 'en']);

    // Retrieve saved language from localStorage or default to Arabic
    const savedLang = localStorage.getItem('language') || 'ar';
    this.translateService.use(savedLang);

    // Update the html dir attribute based on language
    this.translateService.onLangChange.subscribe((event) => {
      const dir = event.lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.dir = dir;
      document.documentElement.lang = event.lang;
    });
  }

  ngOnInit(): void {
    // ThemeService effect runs automatically via effect() in constructor
  }
}
