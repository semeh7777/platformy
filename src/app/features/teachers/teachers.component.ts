import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherService } from '../../core/services/teacher.service';
import { TeacherCardComponent } from '../../shared/components/teacher-card/teacher-card.component';
import { Teacher } from '../../core/models/models';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, TeacherCardComponent, FormsModule],
  template: `
    <div class="teachers-page">

      <!-- Hero Header -->
      <section class="teachers-hero">
        <div class="teachers-hero__bg" aria-hidden="true">
          <div class="teachers-hero__blob teachers-hero__blob--1"></div>
          <div class="teachers-hero__blob teachers-hero__blob--2"></div>
          <div class="teachers-hero__grid"></div>
        </div>
        <div class="container teachers-hero__content">
          <span class="badge badge--secondary teachers-hero__badge">👨‍🏫 طاقم التدريس</span>
          <h1 class="teachers-hero__title">أفضل الأساتذة في تونس</h1>
          <p class="teachers-hero__subtitle">نخبة من الأساتذة ذوي الكفاءة والخبرة لمساعدتك على التفوق والنجاح</p>

          <!-- Search Bar -->
          <div class="teachers-hero__search">
            <div class="search-hero">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input type="search" [(ngModel)]="searchQuery" (ngModelChange)="applyFilters()"
                     placeholder="ابحث عن أستاذ..." class="search-hero__input" id="teacher-search" />
            </div>
          </div>

          <!-- Stats -->
          <div class="teachers-hero__stats">
            <div class="teachers-hero__stat">
              <span class="teachers-hero__stat-num">{{ teachers().length }}+</span>
              <span>أستاذ متخصص</span>
            </div>
            <div class="teachers-hero__stat-sep">·</div>
            <div class="teachers-hero__stat">
              <span class="teachers-hero__stat-num">10+</span>
              <span>تخصصات</span>
            </div>
            <div class="teachers-hero__stat-sep">·</div>
            <div class="teachers-hero__stat">
              <span class="teachers-hero__stat-num">4.9⭐</span>
              <span>تقييم متوسط</span>
            </div>
          </div>
        </div>
        <div class="teachers-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,60 C480,90 960,30 1440,60 L1440,80 L0,80 Z" fill="var(--color-bg)"/>
          </svg>
        </div>
      </section>

      <!-- Filters Bar -->
      <div class="container filters-bar">
        <div class="filters-bar__chips">
          @for (cat of categories; track cat.value) {
            <button class="filter-chip" [class.filter-chip--active]="selectedCategory === cat.value"
                    (click)="setCategory(cat.value)">
              {{ cat.icon }} {{ cat.label }}
            </button>
          }
        </div>
        @if (filteredTeachers().length !== teachers().length) {
          <div class="filters-bar__result">
            <strong>{{ filteredTeachers().length }}</strong> نتيجة
          </div>
        }
      </div>

      <!-- Teachers Grid -->
      <section class="container teachers-section section">
        @if (isLoading()) {
          <div class="grid grid--3">
            @for (n of [1,2,3,4,5,6]; track n) {
              <div class="card p-4 skeleton-card">
                <div class="flex gap-4 mb-4">
                  <div class="skeleton" style="width:72px;height:72px;border-radius:50%;flex-shrink:0"></div>
                  <div style="flex:1">
                    <div class="skeleton mb-2" style="height:1rem;width:70%"></div>
                    <div class="skeleton mb-2" style="height:0.875rem;width:50%"></div>
                    <div class="skeleton" style="height:0.75rem;width:40%"></div>
                  </div>
                </div>
                <div class="skeleton mb-2" style="height:3.5rem"></div>
                <div class="skeleton" style="height:2.5rem;border-radius:0.5rem"></div>
              </div>
            }
          </div>
        } @else if (filteredTeachers().length > 0) {
          <div class="grid grid--3">
            @for (teacher of filteredTeachers(); track teacher.id) {
              <app-teacher-card [teacher]="teacher" />
            }
          </div>
        } @else {
          <div class="empty-state card">
            <div class="empty-state__icon">🔍</div>
            <h3>لا يوجد أساتذة مطابقون</h3>
            <p>حاول تغيير كلمات البحث أو الفلاتر المحددة.</p>
            <button class="btn btn--primary mt-3" (click)="resetFilters()">عرض جميع الأساتذة</button>
          </div>
        }
      </section>

      <!-- CTA Section -->
      <section class="teachers-cta">
        <div class="container teachers-cta__content">
          <div class="teachers-cta__icon">🎓</div>
          <h2 class="teachers-cta__title">هل أنت أستاذ متمرس؟</h2>
          <p class="teachers-cta__desc">انضم إلى فريق أساتذتنا وشارك خبرتك مع آلاف الطلاب في تونس</p>
          <div class="teachers-cta__actions">
            <a href="https://wa.me/21620663043?text=أريد الانضمام كأستاذ" target="_blank"
               rel="noopener noreferrer" class="btn btn--whatsapp btn--lg">
              انضم كأستاذ عبر واتساب
            </a>
            <a routerLink="/contact" class="btn btn--outline btn--lg">تعرف أكثر</a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .teachers-page {
      padding-top: 72px;
      min-height: 100vh;
      background: var(--color-bg);
    }

    /* Hero */
    .teachers-hero {
      position: relative;
      background: var(--gradient-hero);
      padding: 5rem 0 6rem;
      overflow: hidden;
      text-align: center;

      &__bg { position: absolute; inset: 0; pointer-events: none; }
      &__blob {
        position: absolute; border-radius: 50%;
        filter: blur(80px); opacity: 0.3;
        &--1 { width: 500px; height: 500px; background: #7C3AED; top: -100px; right: -50px; animation: float 7s ease-in-out infinite; }
        &--2 { width: 350px; height: 350px; background: #2563EB; bottom: 0; left: -50px; animation: float 9s ease-in-out infinite reverse; }
      }
      &__grid {
        position: absolute; inset: 0;
        background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
        background-size: 48px 48px;
      }
      &__content { position: relative; z-index: 1; }
      &__badge { margin-bottom: 1.25rem; display: inline-flex; }
      &__title { font-size: clamp(2rem, 5vw, 3rem); font-weight: 900; color: white; margin-bottom: 1rem; }
      &__subtitle { font-size: 1.1rem; color: rgba(255,255,255,0.7); max-width: 550px; margin: 0 auto 2rem; }
      &__wave { position: absolute; bottom: -1px; left: 0; right: 0; line-height: 0;
        svg { width: 100%; height: 80px; }
      }
      &__search { max-width: 500px; margin: 0 auto 2rem; }
      &__stats {
        display: flex; align-items: center; justify-content: center; gap: 1.5rem;
        flex-wrap: wrap;
      }
      &__stat { display: flex; align-items: center; gap: 0.5rem; color: rgba(255,255,255,0.8); font-size: 0.875rem; }
      &__stat-num { font-weight: 900; color: white; font-size: 1.1rem; }
      &__stat-sep { color: rgba(255,255,255,0.3); font-size: 1.25rem; }
    }

    /* Search Hero */
    .search-hero {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 100px;
      padding: 0.75rem 1.5rem;
      transition: all 0.2s;

      &:focus-within {
        background: rgba(255,255,255,0.18);
        border-color: rgba(255,255,255,0.4);
      }

      svg { color: rgba(255,255,255,0.6); flex-shrink: 0; }

      &__input {
        flex: 1;
        background: none;
        border: none;
        outline: none;
        font-size: 0.95rem;
        color: white;
        font-family: inherit;
        &::placeholder { color: rgba(255,255,255,0.5); }
      }
    }

    /* Filters Bar */
    .filters-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-top: 2rem;
      padding-bottom: 0.5rem;
      flex-wrap: wrap;

      &__chips { display: flex; gap: 0.5rem; flex-wrap: wrap; }
      &__result { font-size: 0.875rem; color: var(--color-text-muted); white-space: nowrap; }
    }

    .filter-chip {
      padding: 0.4rem 1rem;
      border-radius: 100px;
      border: 1.5px solid var(--color-border);
      background: var(--color-surface);
      color: var(--color-text-secondary);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s ease;

      &:hover {
        border-color: var(--color-primary);
        color: var(--color-primary);
        background: rgba(37, 99, 235, 0.06);
      }

      &--active {
        background: var(--gradient-primary);
        border-color: transparent;
        color: white;
        box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
      }
    }

    /* CTA Section */
    .teachers-cta {
      background: var(--gradient-hero);
      padding: 4rem 0;
      text-align: center;
      margin-top: 2rem;

      &__content { max-width: 600px; margin: 0 auto; }
      &__icon { font-size: 3rem; margin-bottom: 1rem; }
      &__title { font-size: 1.75rem; font-weight: 900; color: white; margin-bottom: 0.75rem; }
      &__desc { color: rgba(255,255,255,0.7); margin-bottom: 2rem; line-height: 1.7; }
      &__actions { display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; }
    }

    .skeleton-card .skeleton {
      background: linear-gradient(90deg, var(--color-border) 25%, var(--color-surface-hover) 50%, var(--color-border) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 0.5rem;
    }

    @keyframes shimmer { to { background-position: -200% 0; } }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    .p-4 { padding: 1.5rem; }
    .flex { display: flex; }
    .gap-4 { gap: 1rem; }
    .mb-2 { margin-bottom: 0.5rem; }
    .mb-4 { margin-bottom: 1rem; }
    .mt-3 { margin-top: 1.5rem; }
  `]
})
export class TeachersComponent implements OnInit {
  private readonly teacherService = inject(TeacherService);
  
  teachers = signal<Teacher[]>([]);
  isLoading = signal(true);
  searchQuery = '';
  selectedCategory = '';

  filteredTeachers = computed(() => {
    const all = this.teachers();
    if (!this.searchQuery && !this.selectedCategory) return all;
    return all.filter(t => {
      const subjectsStr = (t.subjects || []).join(' ').toLowerCase();
      const matchSearch = !this.searchQuery ||
        t.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        subjectsStr.includes(this.searchQuery.toLowerCase());
      const matchCat = !this.selectedCategory ||
        (t.subjects || []).some(s => s.toLowerCase().includes(this.selectedCategory.toLowerCase()));
      return matchSearch && matchCat;
    });
  });

  readonly categories = [
    { value: '', icon: '🌟', label: 'الكل' },
    { value: 'mathematics', icon: '📐', label: 'الرياضيات' },
    { value: 'physics', icon: '⚛️', label: 'الفيزياء' },
    { value: 'computer-science', icon: '💻', label: 'الإعلامية' },
    { value: 'languages', icon: '🌍', label: 'اللغات' },
    { value: 'economics', icon: '📈', label: 'الاقتصاد' },
  ];

  ngOnInit(): void {
    this.teacherService.getAllTeachers().subscribe(teachers => {
      this.teachers.set(teachers);
      this.isLoading.set(false);
    });
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
  }

  applyFilters(): void {}

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
  }
}
