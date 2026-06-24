import { Component, inject, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CourseService } from '../../core/services/course.service';
import { CourseCardComponent } from '../../shared/components/course-card/course-card.component';
import { SearchService } from '../../core/services/search.service';
import { FormsModule } from '@angular/forms';
import { Course } from '../../core/models/models';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, CourseCardComponent, FormsModule],
  template: `
    <div class="courses-page">

      <!-- Hero Header -->
      <section class="courses-hero">
        <div class="courses-hero__bg" aria-hidden="true">
          <div class="courses-hero__blob courses-hero__blob--1"></div>
          <div class="courses-hero__blob courses-hero__blob--2"></div>
          <div class="courses-hero__grid"></div>
        </div>
        <div class="container courses-hero__content">
          <span class="badge badge--primary courses-hero__badge">📚 الدورات التعليمية</span>
          <h1 class="courses-hero__title">تصفح جميع الدورات</h1>
          <p class="courses-hero__subtitle">آلاف الدورات التعليمية لتطوير مهاراتك ومستواك الدراسي</p>

          <!-- Inline search bar -->
          <div class="courses-hero__search">
            <div class="hero-search-bar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input type="search" [(ngModel)]="searchQuery" (input)="applyFilters()"
                     placeholder="ابحث عن دورة..." class="hero-search-bar__input" id="course-search" />
              @if (searchQuery) {
                <button class="hero-search-bar__clear" (click)="searchQuery=''; applyFilters()" type="button">✕</button>
              }
            </div>
          </div>
        </div>
        <div class="courses-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,60 C480,90 960,30 1440,60 L1440,80 L0,80 Z" fill="var(--color-bg)"/>
          </svg>
        </div>
      </section>

      <div class="container courses-layout section">

        <!-- Filters Sidebar -->
        <aside class="filters-sidebar">
          <div class="filters-sidebar__card card">
            <h3 class="filters-sidebar__title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
              تصفية النتائج
            </h3>

            <!-- Category -->
            <div class="filter-group">
              <label class="filter-label">التخصص</label>
              <div class="filter-chips">
                @for (cat of categories; track cat.value) {
                  <button class="filter-chip" [class.filter-chip--active]="selectedCategory === cat.value"
                          (click)="setCategory(cat.value)">
                    {{ cat.icon }} {{ cat.label }}
                  </button>
                }
              </div>
            </div>

            <!-- Level -->
            <div class="filter-group">
              <label class="filter-label">المستوى</label>
              <div class="filter-chips">
                @for (lvl of levels; track lvl.value) {
                  <button class="filter-chip" [class.filter-chip--active]="selectedLevel === lvl.value"
                          (click)="setLevel(lvl.value)">
                    {{ lvl.icon }} {{ lvl.label }}
                  </button>
                }
              </div>
            </div>

            <button class="btn btn--outline btn--full" (click)="resetFilters()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
              </svg>
              إعادة ضبط الفلاتر
            </button>
          </div>

          <!-- Stats mini card -->
          <div class="filter-stats card">
            @for (stat of miniStats; track stat.label) {
              <div class="filter-stat">
                <span class="filter-stat__icon">{{ stat.icon }}</span>
                <div>
                  <div class="filter-stat__val">{{ stat.value }}</div>
                  <div class="filter-stat__label">{{ stat.label }}</div>
                </div>
              </div>
            }
          </div>
        </aside>

        <!-- Main Content -->
        <main class="courses-main">

          <!-- Results bar -->
          <div class="results-bar">
            <div class="results-bar__count">
              @if (!isLoading) {
                <span>
                  عرض <strong>{{ filteredCourses.length }}</strong> من {{ allCourses.length }} دورة
                </span>
              }
            </div>
            <div class="results-bar__sort">
              <label class="filter-label mb-0" style="margin-bottom:0">ترتيب:</label>
              <select [(ngModel)]="sortBy" (change)="applySortAndFilter()" class="sort-select">
                <option value="default">الأحدث</option>
                <option value="price-asc">السعر: الأرخص أولاً</option>
                <option value="price-desc">السعر: الأغلى أولاً</option>
                <option value="rating">الأعلى تقييماً</option>
              </select>
            </div>
          </div>

          @if (isLoading) {
            <div class="grid grid--2">
              @for (n of [1,2,3,4,5,6]; track n) {
                <div class="card skeleton-card">
                  <div class="skeleton" style="height:190px;border-radius:0.875rem 0.875rem 0 0"></div>
                  <div style="padding:1.25rem">
                    <div class="skeleton mb-2" style="height:1rem;width:60%;margin-bottom:0.5rem"></div>
                    <div class="skeleton mb-2" style="height:0.875rem;width:90%;margin-bottom:0.5rem"></div>
                    <div class="skeleton" style="height:0.75rem;width:70%"></div>
                  </div>
                </div>
              }
            </div>
          } @else if (filteredCourses.length > 0) {
            <div class="grid grid--2">
              @for (course of filteredCourses; track course.id) {
                <app-course-card [course]="course" />
              }
            </div>
          } @else {
            <div class="empty-state card">
              <div class="empty-state__icon">🔍</div>
              <h3>لا توجد دورات مطابقة</h3>
              <p>حاول تغيير كلمات البحث أو خيارات التصفية.</p>
              <button class="btn btn--primary mt-3" (click)="resetFilters()">إظهار كل الدورات</button>
            </div>
          }
        </main>
      </div>
    </div>
  `,
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent implements OnInit {
  private readonly courseService = inject(CourseService);
  private readonly searchService = inject(SearchService);
  private readonly route = inject(ActivatedRoute);

  allCourses: Course[] = [];
  filteredCourses: Course[] = [];
  isLoading = true;

  searchQuery = '';
  selectedCategory = '';
  selectedLevel = '';
  sortBy = 'default';

  readonly categories = [
    { value: '', icon: '🌟', label: 'الكل' },
    { value: 'mathematics', icon: '📐', label: 'رياضيات' },
    { value: 'physics', icon: '⚛️', label: 'فيزياء' },
    { value: 'computer-science', icon: '💻', label: 'إعلامية' },
    { value: 'languages', icon: '🌍', label: 'لغات' },
    { value: 'economics', icon: '📈', label: 'اقتصاد' },
    { value: 'management', icon: '🗂️', label: 'تصرف' },
  ];

  readonly levels = [
    { value: '', icon: '🎯', label: 'الكل' },
    { value: 'beginner', icon: '🌱', label: 'مبتدئ' },
    { value: 'intermediate', icon: '📗', label: 'متوسط' },
    { value: 'advanced', icon: '🏆', label: 'متقدم' },
  ];

  readonly miniStats = [
    { icon: '📚', value: '500+', label: 'دورة' },
    { icon: '👨‍🏫', value: '120+', label: 'أستاذ' },
    { icon: '👥', value: '5k+', label: 'طالب' },
  ];

  constructor() {
    effect(() => {
      const q = this.searchService.state().query;
      if (q !== this.searchQuery) {
        this.searchQuery = q;
        this.applyFilters();
      }
    });
  }

  ngOnInit(): void {
    this.courseService.getAllCourses().subscribe(courses => {
      this.allCourses = courses;
      this.isLoading = false;
      this.applyFilters();
    });
  }

  setCategory(val: string): void { this.selectedCategory = val; this.applyFilters(); }
  setLevel(val: string): void { this.selectedLevel = val; this.applyFilters(); }

  applyFilters(): void {
    if (!this.allCourses.length) return;
    let results = this.allCourses.filter(c => {
      const matchCat = !this.selectedCategory || c.category === this.selectedCategory;
      const matchLevel = !this.selectedLevel || c.level === this.selectedLevel;
      const matchQuery = !this.searchQuery ||
        c.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        c.shortDescription.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchLevel && matchQuery;
    });
    this.filteredCourses = this.sortResults(results);
  }

  applySortAndFilter(): void { this.applyFilters(); }

  sortResults(list: Course[]): Course[] {
    switch (this.sortBy) {
      case 'price-asc':  return [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'price-desc': return [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'rating':     return [...list].sort((a, b) => ((b as any).rating || 0) - ((a as any).rating || 0));
      default:           return list;
    }
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.selectedLevel = '';
    this.sortBy = 'default';
    this.searchService.setQuery('');
    this.applyFilters();
  }
}
