import { Component, inject, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';
import { TranslatePipe, TranslateDirective, TranslateService } from '@ngx-translate/core';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, TranslatePipe, TranslateDirective],
  template: `
    <header class="navbar" [class.navbar--scrolled]="isScrolled()" role="banner">
      <div class="container navbar__inner">

        <!-- Logo -->
        <a routerLink="/" class="navbar__logo" [attr.aria-label]="'NAVBAR.HOME' | translate">
          <img src="assets/semah-logo.jpg" alt="Semah Academy" class="navbar__logo-img" />
          <span class="navbar__logo-text">
            {{ 'FOOTER.SAMEH_ACADEMY' | translate }}
            <small>{{ 'NAVBAR.SUBTITLE' | translate }}</small>
          </span>
        </a>

        <!-- Desktop Nav -->
        <nav class="navbar__nav" role="navigation" aria-label="القائمة الرئيسية">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: item.path === '/' }"
              class="navbar__link"
            >
              <span class="navbar__link-icon">{{ item.icon }}</span>
              {{ item.label | translate }}
              <span class="navbar__link-underline"></span>
            </a>
          }
        </nav>

        <!-- Actions -->
        <div class="navbar__actions">
          <!-- Language Switcher -->
          <div class="navbar__lang-switcher">
            <select
              class="navbar__lang-select"
              (change)="changeLanguage($event)"
              [value]="translateService.currentLang() || translateService.fallbackLang()"
            >
              <option value="ar">🇹🇳 العربية</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="en">🇬🇧 English</option>
            </select>
          </div>

          <!-- Theme Toggle -->
          <button
            class="navbar__icon-btn"
            (click)="themeService.toggle()"
            [attr.aria-label]="themeService.isDark() ? ('NAVBAR.LIGHT_MODE' | translate) : ('NAVBAR.DARK_MODE' | translate)"
            [attr.title]="themeService.isDark() ? ('NAVBAR.LIGHT_MODE' | translate) : ('NAVBAR.DARK_MODE' | translate)"
          >
            {{ themeService.isDark() ? '☀️' : '🌙' }}
          </button>

          <!-- WhatsApp CTA -->
          <a
            href="https://wa.me/21620663043"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--whatsapp btn--sm navbar__whatsapp"
            [attr.aria-label]="'NAVBAR.WHATSAPP_CONNECT' | translate"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {{ 'NAVBAR.WHATSAPP' | translate }}
          </a>

          <!-- Mobile Menu Toggle -->
          <button
            class="navbar__hamburger"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="فتح القائمة"
            aria-controls="mobile-menu"
          >
            <span class="hamburger-line" [class.open]="mobileOpen()"></span>
            <span class="hamburger-line" [class.open]="mobileOpen()"></span>
            <span class="hamburger-line" [class.open]="mobileOpen()"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        id="mobile-menu"
        class="navbar__mobile"
        [class.navbar__mobile--open]="mobileOpen()"
        role="dialog"
        aria-label="القائمة المتنقلة"
      >
        <div class="navbar__mobile-header">
          <img src="assets/semah-logo.jpg" alt="Semah Academy" class="navbar__mobile-logo" />
          <span class="navbar__mobile-brand">{{ 'FOOTER.SAMEH_ACADEMY' | translate }}</span>
        </div>
        <nav>
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: item.path === '/' }"
              class="navbar__mobile-link"
              (click)="closeMobileMenu()"
            >
              <span class="navbar__mobile-link-icon">{{ item.icon }}</span>
              {{ item.label | translate }}
              <svg class="navbar__mobile-link-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </a>
          }
          <a
            href="https://wa.me/21620663043"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--whatsapp btn--full mt-2"
            (click)="closeMobileMenu()"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {{ 'NAVBAR.WHATSAPP_CONNECT' | translate }}
          </a>
        </nav>
      </div>

      <!-- Mobile Overlay -->
      @if (mobileOpen()) {
        <div class="navbar__overlay" (click)="closeMobileMenu()" aria-hidden="true"></div>
      }
    </header>
  `,
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);
  readonly translateService = inject(TranslateService);
  readonly isScrolled = signal(false);
  readonly mobileOpen = signal(false);

  readonly navItems: NavItem[] = [
    { label: 'NAVBAR.HOME',     path: '/',         icon: '🏠' },
    { label: 'NAVBAR.COURSES',  path: '/courses',  icon: '📚' },
    { label: 'NAVBAR.TEACHERS', path: '/teachers', icon: '👨‍🏫' },
    { label: 'NAVBAR.SERVICES', path: '/services', icon: '⚡' },
    { label: 'NAVBAR.CONTACT',  path: '/contact',  icon: '✉️' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu(): void {
    this.mobileOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.mobileOpen.set(false);
  }

  changeLanguage(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const lang = select.value;
    this.translateService.use(lang);
    localStorage.setItem('language', lang);
  }
}
