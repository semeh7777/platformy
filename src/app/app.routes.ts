import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'سامح اكاديمي | منصة تعليمية تونسية'
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.adminRoutes),
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] }
  },
  {
    path: 'teacher',
    loadChildren: () => import('./features/teacher/teacher.routes').then(m => m.teacherRoutes),
    canActivate: [authGuard, roleGuard],
    data: { roles: ['teacher'] }
  },
  {
    path: 'student',
    loadChildren: () => import('./features/student/student.routes').then(m => m.studentRoutes),
    canActivate: [authGuard, roleGuard],
    data: { roles: ['student'] }
  },
  {
    path: 'courses',
    loadChildren: () => import('./features/courses/courses.routes').then(m => m.coursesRoutes)
  },
  {
    path: 'teachers',
    loadChildren: () => import('./features/teachers/teachers.routes').then(m => m.teachersRoutes)
  },
  {
    path: 'services',
    loadChildren: () => import('./features/services/services.routes').then(m => m.servicesRoutes)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    title: 'تواصل معنا | سامح اكاديمي'
  },
  {
    path: 'not-found',
    loadComponent: () => import('./features/not-found/not-found.component').then(m => m.NotFoundComponent),
    title: '٤٠٤ | سامح اكاديمي'
  },
  {
    path: '**',
    redirectTo: 'not-found'
  }
];
