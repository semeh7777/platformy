import { Routes } from '@angular/router';

export const coursesRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./courses.component').then(m => m.CoursesComponent),
    title: 'الدورات | سامح اكاديمي'
  },
  {
    path: ':id',
    loadComponent: () => import('./course-details/course-details.component').then(m => m.CourseDetailsComponent)
  }
];
