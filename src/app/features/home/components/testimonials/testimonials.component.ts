import { Component, inject, signal } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TestimonialService } from '../../../../core/services/testimonial.service';
import { Testimonial } from '../../../../core/models/models';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  template: `
    <section class="section testimonials-section" aria-labelledby="testimonials-title">
      <div class="container">
        <div class="text-center mb-4">
          <span class="badge badge--success mb-2">💬 آراء الطلاب</span>
          <h2 class="section-title" id="testimonials-title">ماذا يقول طلابنا؟</h2>
          <p class="section-subtitle mx-auto">آلاف الطلاب يثقون في سامح اكاديمي</p>
        </div>

        <div class="testimonials-grid">
          @for (t of (testimonials$ | async); track t.id) {
            <article class="testimonial-card card animate-fadeInUp" [attr.aria-label]="'تقييم من ' + t.authorName">
              <div class="testimonial-card__header">
                <img [src]="t.authorAvatar" [alt]="t.authorName" class="testimonial-card__avatar" loading="lazy"/>
                <div class="testimonial-card__info">
                  <strong class="testimonial-card__name">{{ t.authorName }}</strong>
                  <span class="testimonial-card__role">{{ t.authorRole }}</span>
                </div>
                @if (t.verified) {
                  <span class="testimonial-card__verified" title="مراجعة موثقة">✓</span>
                }
              </div>
              <div class="testimonial-card__stars" [attr.aria-label]="'تقييم ' + t.rating + ' من ٥'">
                {{ '★'.repeat(t.rating) }}{{ '☆'.repeat(5 - t.rating) }}
              </div>
              <blockquote class="testimonial-card__quote">
                "{{ t.comment }}"
              </blockquote>
              <div class="testimonial-card__service">
                <span>🎯</span> {{ t.service }}
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  readonly testimonials$ = inject(TestimonialService).getAllTestimonials();
}
