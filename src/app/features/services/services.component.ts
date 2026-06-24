import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { PlatformService } from '../../core/models/models';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="services-page">

      <!-- Hero Header -->
      <section class="services-hero">
        <div class="services-hero__bg" aria-hidden="true">
          <div class="services-hero__blob services-hero__blob--1"></div>
          <div class="services-hero__blob services-hero__blob--2"></div>
          <div class="services-hero__grid"></div>
        </div>
        <div class="container services-hero__content">
          <span class="badge badge--primary services-hero__badge">⚡ الخدمات الرقمية</span>
          <h1 class="services-hero__title">خدمات لتسهيل حياتك الدراسية</h1>
          <p class="services-hero__subtitle">نقدم مجموعة من الخدمات الرقمية والتعليمية المصممة خصيصاً لمساعدتك في مسيرتك</p>
        </div>
        <div class="services-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,60 C480,90 960,30 1440,60 L1440,80 L0,80 Z" fill="var(--color-bg)"/>
          </svg>
        </div>
      </section>

      <!-- Why us Row -->
      <section class="container why-us section">
        <div class="why-us__grid">
          @for (feature of whyUs; track feature.title) {
            <div class="why-card">
              <div class="why-card__icon">{{ feature.icon }}</div>
              <h3 class="why-card__title">{{ feature.title }}</h3>
              <p class="why-card__desc">{{ feature.desc }}</p>
            </div>
          }
        </div>
      </section>

      <!-- Services Grid -->
      <section class="container services-section section">
        <div class="section-header text-center">
          <h2 class="section-title">خدماتنا المتاحة</h2>
          <p class="section-subtitle">اختر الخدمة المناسبة واطلبها مباشرة عبر واتساب</p>
        </div>

        @if (isLoading) {
          <div class="grid grid--3">
            @for (n of [1,2,3]; track n) {
              <div class="card p-5">
                <div class="skeleton mb-3" style="height:80px;width:80px;border-radius:50%;margin:0 auto"></div>
                <div class="skeleton mb-2" style="height:1.5rem;width:70%;margin:0 auto"></div>
                <div class="skeleton mb-4" style="height:4rem"></div>
                <div class="skeleton" style="height:2.75rem;border-radius:0.75rem"></div>
              </div>
            }
          </div>
        } @else {
          <div class="grid grid--3">
            @for (srv of services; track srv.id; let i = $index) {
              <article class="service-card card" [class]="'service-card--' + (i % 3)">
                <div class="service-card__badge" *ngIf="i === 0">الأكثر طلباً</div>
                <div class="service-card__icon">{{ srv.icon }}</div>
                <h2 class="service-card__title">{{ srv.title }}</h2>
                <p class="service-card__desc">{{ srv.shortDescription }}</p>

                <div class="service-card__price">
                  @if (srv.price !== null) {
                    <span class="price-val">{{ srv.price }}</span>
                    <span class="price-currency">د.ت</span>
                    <span class="price-per">/ الجلسة</span>
                  } @else {
                    <span class="price-contact">{{ srv.priceLabel }}</span>
                  }
                </div>

                <ul class="service-card__features">
                  @for (feat of srv.features; track feat) {
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                      {{ feat }}
                    </li>
                  }
                </ul>

                <a [href]="'https://wa.me/21620663043?text=' + encodeMsg(srv.title)"
                   target="_blank" rel="noopener noreferrer"
                   class="btn btn--whatsapp btn--full service-card__btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  طلب الخدمة الآن
                </a>
              </article>
            }
          </div>
        }
      </section>

      <!-- How it works -->
      <section class="how-it-works">
        <div class="container">
          <div class="text-center section-header">
            <h2 class="section-title">كيف تعمل؟</h2>
            <p class="section-subtitle">3 خطوات بسيطة للحصول على الخدمة</p>
          </div>
          <div class="steps-grid">
            @for (step of steps; track step.num) {
              <div class="step-card">
                <div class="step-card__num">{{ step.num }}</div>
                <div class="step-card__icon">{{ step.icon }}</div>
                <h3 class="step-card__title">{{ step.title }}</h3>
                <p class="step-card__desc">{{ step.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .services-page {
      padding-top: 72px;
      min-height: 100vh;
      background: var(--color-bg);
    }

    /* Hero */
    .services-hero {
      position: relative;
      background: var(--gradient-hero);
      padding: 5rem 0 6rem;
      overflow: hidden;
      text-align: center;

      &__bg { position: absolute; inset: 0; pointer-events: none; }
      &__blob {
        position: absolute; border-radius: 50%;
        filter: blur(80px); opacity: 0.3;
        &--1 { width: 500px; height: 500px; background: #2563EB; top: -100px; left: -50px; animation: float 6s ease-in-out infinite; }
        &--2 { width: 350px; height: 350px; background: #F59E0B; bottom: 0; right: -50px; animation: float 9s ease-in-out infinite reverse; }
      }
      &__grid {
        position: absolute; inset: 0;
        background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
        background-size: 48px 48px;
      }
      &__content { position: relative; z-index: 1; }
      &__badge { margin-bottom: 1.25rem; display: inline-flex; }
      &__title { font-size: clamp(2rem, 5vw, 3rem); font-weight: 900; color: white; margin-bottom: 1rem; }
      &__subtitle { font-size: 1.1rem; color: rgba(255,255,255,0.7); max-width: 550px; margin: 0 auto; }
      &__wave { position: absolute; bottom: -1px; left: 0; right: 0; line-height: 0;
        svg { width: 100%; height: 80px; }
      }
    }

    /* Why Us */
    .why-us__grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
      @media (max-width: 1023px) { grid-template-columns: repeat(2, 1fr); }
      @media (max-width: 640px) { grid-template-columns: 1fr; }
    }

    .why-card {
      background: var(--color-surface);
      border-radius: 1rem;
      border: 1px solid var(--color-border);
      padding: 1.5rem;
      text-align: center;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
        border-color: rgba(37, 99, 235, 0.2);
      }

      &__icon { font-size: 2rem; margin-bottom: 0.75rem; }
      &__title { font-size: 0.95rem; font-weight: 800; margin-bottom: 0.375rem; }
      &__desc { font-size: 0.8rem; color: var(--color-text-secondary); line-height: 1.5; }
    }

    /* Service Cards */
    .service-card {
      display: flex;
      flex-direction: column;
      padding: 2rem;
      height: 100%;
      transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 4px;
      }

      &--0::before { background: var(--gradient-primary); }
      &--1::before { background: linear-gradient(135deg, #F59E0B, #EF4444); }
      &--2::before { background: linear-gradient(135deg, #059669, #0EA5E9); }

      &:hover {
        transform: translateY(-10px);
        box-shadow: var(--shadow-xl);
        border-color: rgba(37, 99, 235, 0.2);
      }

      &__badge {
        position: absolute;
        top: 1rem; left: 1rem;
        background: var(--gradient-accent);
        color: white;
        font-size: 0.7rem;
        font-weight: 800;
        padding: 0.2rem 0.625rem;
        border-radius: 100px;
        letter-spacing: 0.03em;
      }

      &__icon {
        font-size: 3.5rem;
        margin-bottom: 1.25rem;
        line-height: 1;
        text-align: center;
      }

      &__title {
        font-size: 1.25rem;
        font-weight: 800;
        margin-bottom: 0.75rem;
        text-align: center;
      }

      &__desc {
        color: var(--color-text-secondary);
        font-size: 0.9rem;
        line-height: 1.7;
        margin-bottom: 1.5rem;
        text-align: center;
      }

      &__price {
        display: flex;
        align-items: baseline;
        justify-content: center;
        gap: 0.25rem;
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: rgba(37, 99, 235, 0.05);
        border-radius: 0.75rem;
        border: 1px dashed rgba(37, 99, 235, 0.2);

        .price-val { font-size: 2.25rem; font-weight: 900; color: var(--color-primary); }
        .price-currency { font-size: 1rem; font-weight: 700; color: var(--color-primary); }
        .price-per { font-size: 0.8rem; color: var(--color-text-muted); }
        .price-contact { font-size: 1.1rem; font-weight: 700; color: var(--color-primary); }
      }

      &__features {
        list-style: none;
        padding: 0;
        margin: 0 0 1.5rem;
        flex: 1;

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.625rem;
          font-size: 0.875rem;
          color: var(--color-text-primary);
          margin-bottom: 0.625rem;

          svg { color: var(--color-success); flex-shrink: 0; margin-top: 2px; }
        }
      }

      &__btn { margin-top: auto; }
    }

    /* How it Works */
    .how-it-works {
      background: var(--color-bg-alt);
      padding: 4rem 0;

      [data-theme="dark"] & { background: var(--color-surface); }
    }

    .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-top: 3rem;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 40px;
        left: 20%;
        right: 20%;
        height: 2px;
        background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
        z-index: 0;
        @media (max-width: 768px) { display: none; }
      }

      @media (max-width: 768px) { grid-template-columns: 1fr; }
    }

    .step-card {
      text-align: center;
      position: relative;
      z-index: 1;

      &__num {
        width: 52px; height: 52px;
        background: var(--gradient-primary);
        border-radius: 50%;
        color: white;
        font-size: 1.25rem;
        font-weight: 900;
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 1rem;
        box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
      }

      &__icon { font-size: 2rem; margin-bottom: 0.75rem; }
      &__title { font-size: 1rem; font-weight: 800; margin-bottom: 0.5rem; }
      &__desc { font-size: 0.875rem; color: var(--color-text-secondary); line-height: 1.6; }
    }

    .section-header { margin-bottom: 3rem; }

    .skeleton {
      background: linear-gradient(90deg, var(--color-border) 25%, var(--color-surface-hover) 50%, var(--color-border) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 0.5rem;
    }

    @keyframes shimmer { to { background-position: -200% 0; } }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    .p-5 { padding: 2rem; }
    .mb-2 { margin-bottom: 0.5rem; }
    .mb-3 { margin-bottom: 0.75rem; }
    .mb-4 { margin-bottom: 1rem; }
  `]
})
export class ServicesComponent implements OnInit {
  private readonly http = inject(HttpClient);
  services: PlatformService[] = [];
  isLoading = true;

  readonly whyUs = [
    { icon: '🎯', title: 'جلسات مخصصة', desc: 'دروس تناسب مستواك واحتياجاتك الفردية' },
    { icon: '⚡', title: 'سرعة في الرد', desc: 'نرد عليك فوراً عبر واتساب 24/7' },
    { icon: '💰', title: 'أسعار معقولة', desc: 'خدمات عالية الجودة بأسعار في متناول الجميع' },
    { icon: '🏆', title: 'نتائج مضمونة', desc: 'آلاف الطلاب حققوا أهدافهم معنا' },
  ];

  readonly steps = [
    { num: '1', icon: '💬', title: 'تواصل معنا', desc: 'اضغط على زر "طلب الخدمة" وسيفتح واتساب مباشرة مع رسالة جاهزة' },
    { num: '2', icon: '📋', title: 'حدد احتياجاتك', desc: 'أخبرنا بتفاصيل ما تحتاجه وسنرتب لك الجلسة المناسبة' },
    { num: '3', icon: '🚀', title: 'ابدأ التعلم', desc: 'استمتع بجلستك التعليمية مع أفضل الأساتذة وحقق أهدافك' },
  ];

  ngOnInit(): void {
    this.http.get<PlatformService[]>('assets/data/services.json').subscribe({
      next: data => { this.services = data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  encodeMsg(title: string): string {
    return encodeURIComponent(`أريد طلب خدمة: ${title}`);
  }
}
