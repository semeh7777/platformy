import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { TeacherService } from '../../../core/services/teacher.service';
import { Teacher } from '../../../core/models/models';

@Component({
  selector: 'app-teacher-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (isLoading) {
      <div class="container py-8 text-center">
        <div class="loader"></div>
        <p class="mt-4">جاري التحميل...</p>
      </div>
    } @else if (teacher) {
      <div class="teacher-profile-header">
        <div class="container">
          <div class="breadcrumbs mb-4">
            <a routerLink="/">الرئيسية</a> &gt;
            <a routerLink="/teachers">الأساتذة</a> &gt;
            <span>{{ teacher.name }}</span>
          </div>

          <div class="profile-card card">
            <div class="profile-info">
              <img [src]="teacher.avatar" [alt]="teacher.name" class="profile-avatar"/>
              <div class="profile-details">
                <div class="flex items-center gap-2 mb-2">
                  <h1 class="profile-name">{{ teacher.name }}</h1>
                  @if (teacher.verified) {
                    <span class="verified-badge" title="أستاذ موثق">✓ موثق</span>
                  }
                </div>
                <p class="profile-location">📍 {{ teacher.location }}</p>
                <div class="profile-tags mt-3">
                  @for (sub of teacher.subjects; track sub) {
                    <span class="badge badge--primary">{{ sub }}</span>
                  }
                </div>
              </div>
            </div>

            <div class="profile-actions">
              <div class="profile-price">
                <span class="price-val">{{ teacher.pricePerHour }}</span>
                <span class="price-unit">د.ت / ساعة</span>
              </div>
              <a [href]="'https://wa.me/' + teacher.whatsapp.replace('+', '')" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--lg">
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="container py-8 layout-grid">
        <main class="main-content">
          <div class="card p-6 mb-6">
            <h2 class="section-title">نبذة عن الأستاذ</h2>
            <div class="text-content" [innerHTML]="teacher.bio"></div>
          </div>

          <div class="card p-6">
            <h2 class="section-title">إحصائيات</h2>
            <div class="stats-grid">
              <div class="stat-box">
                <span class="stat-icon">🎓</span>
                <span class="stat-num">{{ teacher.studentsCount }}+</span>
                <span class="stat-label">طالب</span>
              </div>
              <div class="stat-box">
                <span class="stat-icon">⏱️</span>
                <span class="stat-num">{{ teacher.experience }}</span>
                <span class="stat-label">سنوات خبرة</span>
              </div>
              <div class="stat-box">
                <span class="stat-icon">📚</span>
                <span class="stat-num">{{ teacher.coursesCount }}</span>
                <span class="stat-label">دورة تعليمية</span>
              </div>
              <div class="stat-box">
                <span class="stat-icon">⭐</span>
                <span class="stat-num">{{ teacher.rating }}</span>
                <span class="stat-label">{{ teacher.reviewCount }} تقييم</span>
              </div>
            </div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="card p-6 contact-info">
            <h3 class="font-bold mb-4">معلومات التواصل</h3>
            <ul class="contact-list">
              <li>
                <span class="icon">📧</span>
                <a [href]="'mailto:' + teacher.email">{{ teacher.email }}</a>
              </li>
              <li>
                <span class="icon">📞</span>
                <a [href]="'tel:' + teacher.phone" dir="ltr">{{ teacher.phone }}</a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    }
  `,
  styleUrls: ['./teacher-details.component.scss']
})
export class TeacherDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly teacherService = inject(TeacherService);
  private readonly title = inject(Title);

  teacher: Teacher | null = null;
  isLoading = true;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.teacherService.getTeacherById(id).subscribe(teacher => {
          if (teacher) {
            this.teacher = teacher;
            this.title.setTitle(`${teacher.name} | سامح اكاديمي`);
          } else {
            this.router.navigate(['/not-found']);
          }
          this.isLoading = false;
        });
      }
    });
  }
}
