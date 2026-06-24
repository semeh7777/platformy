import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../../../core/services/course.service';
import { CourseCardComponent } from '../../../../shared/components/course-card/course-card.component';

@Component({
  selector: 'app-popular-courses',
  standalone: true,
  imports: [CommonModule, AsyncPipe, RouterLink, CourseCardComponent],
  template: `
    <section class="section" aria-labelledby="courses-title">
      <div class="container">
        <div class="popular-header">
          <div>
            <span class="badge badge--accent mb-2">🔥 الأكثر شعبية</span>
            <h2 class="section-title" id="courses-title">الدورات الأكثر طلباً</h2>
            <p class="section-subtitle">دورات اختارها الآلاف من الطلاب التونسيين</p>
          </div>
          <a routerLink="/courses" class="btn btn--outline">كل الدورات ←</a>
        </div>

        <div class="grid grid--3">
          @for (course of (courses$ | async); track course.id) {
            <app-course-card [course]="course" />
          }
          @if (!(courses$ | async)) {
            @for (n of [1,2,3]; track n) {
              <div class="card">
                <div class="skeleton" style="height:180px;border-radius:0.875rem 0.875rem 0 0"></div>
                <div style="padding:1rem">
                  <div class="skeleton mb-2" style="height:1rem;width:90%"></div>
                  <div class="skeleton" style="height:0.75rem;width:70%"></div>
                </div>
              </div>
            }
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .popular-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }
    .mb-2 { margin-bottom: 1rem; }
  `]
})
export class PopularCoursesComponent {
  readonly courses$ = inject(CourseService).getFeaturedCourses();
}
