import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { CourseService } from '../../../core/services/course.service';
import { BookingService } from '../../../core/services/booking.service';
import { Course } from '../../../core/models/models';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (isLoading) {
      <div class="container py-8 text-center">
        <div class="loader"></div>
        <p class="mt-4">جاري التحميل...</p>
      </div>
    } @else if (course) {
      <!-- Course Hero -->
      <section class="course-hero">
        <div class="container">
          <div class="course-hero__inner">
            <div class="course-hero__content">
              <div class="breadcrumbs">
                <a routerLink="/">الرئيسية</a> &gt;
                <a routerLink="/courses">الدورات</a> &gt;
                <span>{{ course.title }}</span>
              </div>
              
              <div class="flex gap-2 mt-4 mb-4">
                <span class="badge badge--primary">{{ getCategoryName(course.category) }}</span>
                <span class="badge badge--success">{{ getLevelName(course.level) }}</span>
                @if (course.isFree) {
                  <span class="badge badge--accent">مجاني 🎁</span>
                }
              </div>

              <h1 class="course-title">{{ course.title }}</h1>
              <p class="course-desc">{{ course.shortDescription }}</p>

              <div class="course-meta">
                <div class="course-meta__item">
                  <span class="course-meta__icon">⭐</span>
                  <strong>{{ course.rating }}</strong>
                  <span class="text-muted">({{ course.reviewCount }} تقييم)</span>
                </div>
                <div class="course-meta__item">
                  <span class="course-meta__icon">👨‍🏫</span>
                  <strong>أستاذ الدورة:</strong>
                  <a [routerLink]="['/teachers', course.teacherId]" class="teacher-link">{{ course.teacherName }}</a>
                </div>
                <div class="course-meta__item">
                  <span class="course-meta__icon">🌐</span>
                  <strong>اللغة:</strong> {{ course.language }}
                </div>
                <div class="course-meta__item">
                  <span class="course-meta__icon">🔄</span>
                  <strong>آخر تحديث:</strong> {{ course.lastUpdated | date:'mediumDate' }}
                </div>
              </div>
            </div>

            <!-- Booking Card (Desktop) -->
            <div class="course-booking-card card desktop-only">
              <img [src]="course.thumbnail" [alt]="course.title" class="booking-thumb" />
              <div class="booking-body">
                <div class="price-section">
                  @if (course.isFree) {
                    <span class="price-free">مجاني بالكامل</span>
                  } @else {
                    <span class="price-amount">{{ course.price }}</span>
                    <span class="price-currency">د.ت</span>
                  }
                </div>
                
                <button class="btn btn--primary btn--full btn--lg mb-3" (click)="onBook()">
                  @if (course.isFree) { ابدأ التعلم مجاناً } @else { احجز الدورة الآن }
                </button>
                
                <ul class="features-list">
                  <li>✅ وصول مدى الحياة للمحتوى</li>
                  <li>✅ شهادة إتمام معتمدة</li>
                  <li>✅ دعم مباشر من الأستاذ</li>
                  <li>✅ ضمان استرجاع الأموال (١٤ يوم)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Content -->
      <section class="container py-8 course-layout">
        <div class="course-main">
          <div class="card p-6 mb-6">
            <h2 class="section-heading">ماذا ستتعلم في هذه الدورة؟</h2>
            <ul class="learning-objectives">
              @for (obj of course.objectives; track obj) {
                <li><span class="check">✓</span> {{ obj }}</li>
              }
            </ul>
          </div>

          <div class="card p-6 mb-6">
            <h2 class="section-heading">وصف الدورة</h2>
            <div class="course-long-desc" [innerHTML]="course.description"></div>
          </div>

          <div class="card p-6">
            <h2 class="section-heading">المتطلبات الأساسية</h2>
            <ul class="requirements-list">
              @for (req of course.requirements; track req) {
                <li>• {{ req }}</li>
              }
            </ul>
          </div>
        </div>
      </section>

      <!-- Mobile Sticky Booking Bar -->
      <div class="mobile-booking-bar mobile-only">
        <div class="price">
          @if (course.isFree) {
            <span class="price-free">مجاني</span>
          } @else {
            <span class="price-amount">{{ course.price }}</span>
            <span class="price-currency">د.ت</span>
          }
        </div>
        <button class="btn btn--primary" (click)="onBook()">
          @if (course.isFree) { ابدأ الآن } @else { احجز الدورة }
        </button>
      </div>
    }
  `,
  styleUrls: ['./course-details.component.scss']
})
export class CourseDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);
  private readonly bookingService = inject(BookingService);
  private readonly title = inject(Title);

  course: Course | null = null;
  isLoading = true;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.courseService.getCourseById(id).subscribe(course => {
          if (course) {
            this.course = course;
            this.title.setTitle(`${course.title} | سامح اكاديمي`);
          } else {
            this.router.navigate(['/not-found']);
          }
          this.isLoading = false;
        });
      }
    });
  }

  getCategoryName(cat: string): string {
    const map: Record<string, string> = {
      'mathematics': 'الرياضيات', 'physics': 'الفيزياء',
      'computer-science': 'علوم الحاسوب', 'languages': 'اللغات',
      'economics': 'الاقتصاد', 'management': 'التصرف'
    };
    return map[cat] || cat;
  }

  getLevelName(level: string): string {
    const map: Record<string, string> = {
      'beginner': 'مبتدئ', 'intermediate': 'متوسط', 'advanced': 'متقدم'
    };
    return map[level] || level;
  }

  onBook(): void {
    if (this.course) {
      this.bookingService.openBooking({
        courseId: this.course.id,
        totalAmount: this.course.price
      });
    }
  }
}
