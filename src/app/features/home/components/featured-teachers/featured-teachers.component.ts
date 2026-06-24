import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TeacherService } from '../../../../core/services/teacher.service';
import { TeacherCardComponent } from '../../../../shared/components/teacher-card/teacher-card.component';

@Component({
  selector: 'app-featured-teachers',
  standalone: true,
  imports: [CommonModule, AsyncPipe, RouterLink, TeacherCardComponent],
  template: `
    <section class="section teachers-section" aria-labelledby="teachers-title">
      <div class="container">
        <div class="teachers-section__header">
          <div>
            <span class="badge badge--secondary mb-2">👨‍🏫 الأساتذة</span>
            <h2 class="section-title" id="teachers-title">أفضل أساتذة تونس</h2>
            <p class="section-subtitle">أساتذة معتمدون بخبرات مميزة في جميع المواد</p>
          </div>
          <a routerLink="/teachers" class="btn btn--outline">عرض جميع الأساتذة ←</a>
        </div>

        <div class="grid grid--3">
          @for (teacher of (teachers$ | async); track teacher.id) {
            <app-teacher-card [teacher]="teacher" />
          }
          @if (!(teachers$ | async)) {
            @for (n of [1,2,3]; track n) {
              <div class="card skeleton-card">
                <div class="skeleton" style="height:80px;width:80px;border-radius:50%;margin-bottom:1rem"></div>
                <div class="skeleton" style="height:1rem;width:80%;margin-bottom:0.5rem"></div>
                <div class="skeleton" style="height:0.75rem;width:60%"></div>
              </div>
            }
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .teachers-section {
      background: var(--color-bg-alt);
      &__header {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1.5rem;
        margin-bottom: 2.5rem;
      }
    }
    .skeleton-card { padding: 1.5rem; }
  `]
})
export class FeaturedTeachersComponent {
  readonly teachers$ = inject(TeacherService).getFeaturedTeachers();
}
