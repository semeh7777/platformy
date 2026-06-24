import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Course } from '../../../core/models/models';
import { BookingService } from '../../../core/services/booking.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <article class="course-card card" [attr.aria-label]="course.title">
      <!-- Thumbnail -->
      <div class="course-card__thumb">
        <img
          [src]="course.thumbnail"
          [alt]="course.title"
          loading="lazy"
          class="course-card__img"
          (error)="onImgError($event)"
        />
        <div class="course-card__badges">
          @if (course.isFree) {
            <span class="badge badge--success">مجاني 🎁</span>
          }
          @if (course.bestseller) {
            <span class="badge badge--accent">الأكثر مبيعاً 🔥</span>
          }
          @if (course.featured && !course.bestseller) {
            <span class="badge badge--primary">مميز ⭐</span>
          }
        </div>
        <div class="course-card__level">
          <span class="badge" [ngClass]="levelClass">{{ levelLabel }}</span>
        </div>
      </div>

      <!-- Body -->
      <div class="course-card__body">
        <div class="course-card__category">{{ categoryLabel }}</div>
        <h3 class="course-card__title">
          <a [routerLink]="['/courses', course.id]" class="course-card__title-link">
            {{ course.title }}
          </a>
        </h3>
        <p class="course-card__desc">{{ course.shortDescription }}</p>

        <!-- Stats -->
        <div class="course-card__stats">
          <div class="course-card__rating">
            <span class="course-card__stars" [attr.aria-label]="'تقييم: ' + course.rating + ' من ٥'">
              {{ stars }}
            </span>
            <span class="course-card__rating-value">{{ course.rating }}</span>
            <span class="course-card__rating-count">({{ course.reviewCount }})</span>
          </div>
          <div class="course-card__meta">
            <span title="عدد الدروس">📖 {{ course.lessonsCount }} درس</span>
            <span title="المدة">⏱ {{ course.duration }}</span>
          </div>
        </div>

        <!-- Footer -->
        <div class="course-card__footer">
          <div class="course-card__price">
            @if (course.isFree) {
              <span class="course-card__price-free">مجاني</span>
            } @else {
              <span class="course-card__price-amount">{{ course.price }}</span>
              <span class="course-card__price-currency">د.ت</span>
            }
          </div>
          <button
            class="btn btn--primary btn--sm"
            (click)="onBook()"
            [attr.aria-label]="'احجز دورة ' + course.title"
          >
            @if (course.isFree) { ابدأ مجاناً } @else { احجز الآن }
          </button>
        </div>
      </div>
    </article>
  `,
  styleUrls: ['./course-card.component.scss']
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;

  private readonly bookingService = inject(BookingService);

  get stars(): string {
    const full = Math.floor(this.course.rating);
    const half = this.course.rating % 1 >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
  }

  get levelLabel(): string {
    const map: Record<string, string> = {
      beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم'
    };
    return map[this.course.level] ?? this.course.level;
  }

  get levelClass(): string {
    const map: Record<string, string> = {
      beginner: 'badge--success', intermediate: 'badge--accent', advanced: 'badge--secondary'
    };
    return map[this.course.level] ?? '';
  }

  get categoryLabel(): string {
    const map: Record<string, string> = {
      'mathematics': '📐 الرياضيات', 'physics': '⚛️ الفيزياء',
      'computer-science': '💻 علوم الحاسوب', 'economics': '📈 الاقتصاد',
      'management': '🏢 التصرف', 'languages': '🌍 اللغات', 'other': '📚 أخرى'
    };
    return map[this.course.category] ?? this.course.category;
  }

  onBook(): void {
    this.bookingService.openBooking({
      courseId: this.course.id,
      totalAmount: this.course.price,
    });
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=60';
  }
}
