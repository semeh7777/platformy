import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <div class="not-found__bg" aria-hidden="true">
        <div class="not-found__blob not-found__blob--1"></div>
        <div class="not-found__blob not-found__blob--2"></div>
        <div class="not-found__grid"></div>
      </div>

      <div class="container not-found__content">
        <div class="not-found__card animate-fadeInUp">
          <div class="not-found__number" aria-hidden="true">
            <span class="digit">4</span>
            <span class="digit digit--zero">
              <span class="digit-zero-inner">0</span>
            </span>
            <span class="digit">4</span>
          </div>

          <div class="not-found__illustration" aria-hidden="true">
            <span class="illustration-emoji">🔍</span>
          </div>

          <h1 class="not-found__title">الصفحة غير موجودة</h1>
          <p class="not-found__desc">
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.<br>
            ربما تكون قد كتبت الرابط بشكل خاطئ أو أن الصفحة لم تعد موجودة.
          </p>

          <div class="not-found__actions">
            <a routerLink="/" class="btn btn--primary btn--lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              العودة للرئيسية
            </a>
            <a routerLink="/courses" class="btn btn--outline btn--lg">
              📚 تصفح الدورات
            </a>
          </div>

          <div class="not-found__links">
            <span>روابط مفيدة:</span>
            <a routerLink="/teachers">الأساتذة</a>
            <span>·</span>
            <a routerLink="/services">الخدمات</a>
            <span>·</span>
            <a routerLink="/contact">تواصل معنا</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found {
      min-height: 100vh;
      padding-top: 72px;
      background: var(--gradient-hero);
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;

      &__bg { position: absolute; inset: 0; pointer-events: none; }
      &__blob {
        position: absolute; border-radius: 50%;
        filter: blur(80px); opacity: 0.25;
        &--1 { width: 500px; height: 500px; background: #3B82F6; top: -100px; right: -50px; animation: float 6s ease-in-out infinite; }
        &--2 { width: 400px; height: 400px; background: #7C3AED; bottom: 0; left: -50px; animation: float 8s ease-in-out infinite reverse; }
      }
      &__grid {
        position: absolute; inset: 0;
        background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
        background-size: 48px 48px;
      }

      &__content {
        position: relative; z-index: 1;
        display: flex; justify-content: center;
        padding: 3rem 1.5rem;
      }

      &__card {
        background: rgba(255, 255, 255, 0.07);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 2rem;
        padding: 3.5rem 2.5rem;
        max-width: 560px;
        width: 100%;
        text-align: center;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3);

        @media (max-width: 480px) { padding: 2.5rem 1.5rem; }
      }

      &__number {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
        font-size: clamp(4rem, 15vw, 7rem);
        font-weight: 900;
        color: white;
        line-height: 1;
        text-shadow: 0 0 40px rgba(59, 130, 246, 0.5);
      }

      &__illustration {
        font-size: 3.5rem;
        margin-bottom: 1.5rem;
        animation: bounce 2s ease-in-out infinite;
      }

      &__title {
        font-size: clamp(1.25rem, 4vw, 1.75rem);
        font-weight: 900;
        color: white;
        margin-bottom: 1rem;
      }

      &__desc {
        font-size: 0.95rem;
        color: rgba(255, 255, 255, 0.65);
        line-height: 1.8;
        margin-bottom: 2rem;
      }

      &__actions {
        display: flex;
        justify-content: center;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 2rem;
      }

      &__links {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.625rem;
        flex-wrap: wrap;
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.5);

        a {
          color: rgba(255, 255, 255, 0.75);
          text-decoration: none;
          transition: color 0.2s;
          &:hover { color: white; text-decoration: underline; }
        }
      }
    }

    .digit {
      display: inline-block;
      background: linear-gradient(135deg, white 0%, rgba(255, 255, 255, 0.7) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .digit--zero {
      position: relative;
      .digit-zero-inner {
        display: inline-block;
        animation: spin360 6s linear infinite;
      }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }

    @keyframes spin360 {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .animate-fadeInUp {
      animation: fadeInUp 0.6s ease forwards;
    }

    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class NotFoundComponent {}
