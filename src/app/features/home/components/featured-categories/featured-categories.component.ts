import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../../../core/services/category.service';
import { Category } from '../../../../core/models/models';

@Component({
  selector: 'app-featured-categories',
  standalone: true,
  imports: [CommonModule, AsyncPipe, RouterLink],
  template: `
    <section class="section categories-section" aria-labelledby="categories-title">
      <div class="container">
        <div class="section-header text-center">
          <span class="badge badge--primary mb-2">📚 التخصصات</span>
          <h2 class="section-title" id="categories-title">اختر تخصصك</h2>
          <p class="section-subtitle mx-auto">من الرياضيات إلى البرمجة، لدينا ما يناسبك</p>
        </div>

        <div class="categories-grid">
          @for (cat of (categories$ | async); track cat.id) {
            <a
              routerLink="/courses"
              [queryParams]="{ category: cat.slug }"
              class="category-card"
              [style.--cat-gradient]="cat.color"
              [attr.aria-label]="cat.name + ' - ' + cat.courseCount + ' دورة'"
            >
              <div class="category-card__icon">{{ cat.icon }}</div>
              <h3 class="category-card__name">{{ cat.name }}</h3>
              <p class="category-card__desc">{{ cat.description }}</p>
              <div class="category-card__stats">
                <span>{{ cat.courseCount }} دورة</span>
                <span>•</span>
                <span>{{ cat.teacherCount }} أستاذ</span>
              </div>
              <div class="category-card__arrow">←</div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./featured-categories.component.scss']
})
export class FeaturedCategoriesComponent {
  readonly categories$ = inject(CategoryService).getAllCategories();
}
