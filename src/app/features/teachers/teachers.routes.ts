import { Routes } from '@angular/router';

export const teachersRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./teachers.component').then(m => m.TeachersComponent),
    title: 'الأساتذة | سامح اكاديمي'
  },
  {
    path: ':id',
    loadComponent: () => import('./teacher-details/teacher-details.component').then(m => m.TeacherDetailsComponent)
  }
];
