import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturedCategoriesComponent } from './components/featured-categories/featured-categories.component';
import { FeaturedTeachersComponent } from './components/featured-teachers/featured-teachers.component';
import { PopularCoursesComponent } from './components/popular-courses/popular-courses.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { CtaSectionComponent } from './components/cta-section/cta-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    FeaturedCategoriesComponent,
    FeaturedTeachersComponent,
    PopularCoursesComponent,
    TestimonialsComponent,
    CtaSectionComponent
  ],
  template: `
    <app-hero />
    <app-featured-categories />
    <app-popular-courses />
    <app-featured-teachers />
    <app-testimonials />
    <app-cta-section />
  `
})
export class HomeComponent {}
