import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../../../core/services/search.service';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, FormsModule, TranslatePipe, TranslateDirective],
  template: `
    <section class="hero" aria-label="الصفحة الرئيسية">
      <!-- Background decorations -->
      <div class="hero__bg" aria-hidden="true">
        <div class="hero__blob hero__blob--1"></div>
        <div class="hero__blob hero__blob--2"></div>
        <div class="hero__grid"></div>
      </div>

      <div class="container hero__content">
        <div class="hero__text animate-fadeInUp">
          <div class="hero__badge animate-fadeInDown">
            <span>🇹🇳</span>
            <span>{{ 'HERO.BADGE' | translate }}</span>
          </div>

          <h1 class="hero__title">
            {{ 'HERO.TITLE_1' | translate }}
            <span class="hero__title-accent text-gradient">{{ 'HERO.TITLE_2' | translate }}</span>
          </h1>

          <p class="hero__desc">
            {{ 'HERO.DESCRIPTION' | translate }}
          </p>

          <!-- Stats -->
          <div class="hero__stats animate-fadeInUp delay-2">
            @for (stat of stats; track stat.label) {
              <div class="hero__stat">
                <span class="hero__stat-num">{{ stat.value }}</span>
                <span class="hero__stat-label">{{ stat.label | translate }}</span>
              </div>
            }
          </div>

          <!-- CTA Buttons -->
          <div class="hero__cta animate-fadeInUp delay-3">
            <a routerLink="/auth" class="btn btn--primary btn--lg">
              🚀 {{ 'HERO.START_LEARNING' | translate }}
            </a>
            <a routerLink="/teachers" class="btn btn--outline btn--lg">
              👨‍🏫 {{ 'HERO.BROWSE_TEACHERS' | translate }}
            </a>
          </div>
        </div>

        <!-- Search Box -->
        <div class="hero__search animate-fadeInUp delay-4">
          <div class="search-box">
            <h3 class="search-box__title">🔍 {{ 'HERO.SEARCH_TITLE' | translate }}</h3>
            <div class="search-box__inner">
              <input
                type="search"
                [(ngModel)]="searchQuery"
                (keyup.enter)="onSearch()"
                class="search-box__input"
                [placeholder]="'HERO.SEARCH_PLACEHOLDER' | translate"
                aria-label="البحث"
                id="hero-search"
              />
              <button class="search-box__btn" (click)="onSearch()" type="button" aria-label="ابحث">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
              </button>
            </div>
            <div class="search-box__tags">
              @for (tag of popularTags; track tag) {
                <button class="search-box__tag" (click)="searchFor(tag)" type="button">{{ tag }}</button>
              }
            </div>
          </div>

          <!-- Floating cards -->
          <div class="hero__float hero__float--1 animate-float">
            <span>🏆</span>
            <div>
              <strong>500+ طالب</strong>
              <small>نجحوا هذا العام</small>
            </div>
          </div>
          <div class="hero__float hero__float--2 animate-float delay-2">
            <span>⭐</span>
            <div>
              <strong>4.9/5 تقييم</strong>
              <small>من طلابنا</small>
            </div>
          </div>
        </div>
      </div>

      <!-- Wave Divider -->
      <div class="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,60 C480,90 960,30 1440,60 L1440,80 L0,80 Z" fill="var(--color-bg)"/>
        </svg>
      </div>
    </section>
  `,
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  private readonly searchService = inject(SearchService);
  searchQuery = '';

  readonly stats = [
    { value: '120+', label: 'HERO.STATS.TEACHERS' },
    { value: '500+', label: 'HERO.STATS.COURSES' },
    { value: '5000+', label: 'HERO.STATS.STUDENTS' },
    { value: '4.9⭐', label: 'HERO.STATS.RATING' },
  ];

  readonly popularTags = ['رياضيات', 'Python', 'إنجليزية', 'فيزياء', 'IELTS', 'Canva'];

  onSearch(): void {
    if (!this.searchQuery.trim()) return;
    this.searchService.setQuery(this.searchQuery.trim());
    window.location.href = `/courses?q=${encodeURIComponent(this.searchQuery.trim())}`;
  }

  searchFor(tag: string): void {
    this.searchQuery = tag;
    this.onSearch();
  }
}
