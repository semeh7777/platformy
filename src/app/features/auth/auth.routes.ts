import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent),
    title: 'تسجيل الدخول | سامح اكاديمي'
  },
  {
    path: 'register-student',
    loadComponent: () => import('./register-student/register-student.component').then(m => m.RegisterStudentComponent),
    title: 'انشاء حساب طالب | سامح اكاديمي'
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
