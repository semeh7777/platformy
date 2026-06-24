import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="contact-page">

      <!-- Hero Header -->
      <section class="contact-hero">
        <div class="contact-hero__bg" aria-hidden="true">
          <div class="contact-hero__blob contact-hero__blob--1"></div>
          <div class="contact-hero__blob contact-hero__blob--2"></div>
          <div class="contact-hero__grid"></div>
        </div>
        <div class="container contact-hero__content">
          <span class="badge badge--success contact-hero__badge">✉️ تواصل معنا</span>
          <h1 class="contact-hero__title">نحن هنا لمساعدتك</h1>
          <p class="contact-hero__subtitle">هل لديك استفسار أو اقتراح؟ فريق الدعم متاح للإجابة على جميع أسئلتك</p>
        </div>
        <div class="contact-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,60 C480,90 960,30 1440,60 L1440,80 L0,80 Z" fill="var(--color-bg)"/>
          </svg>
        </div>
      </section>

      <!-- Contact Cards Row -->
      <section class="container contact-cards section">
        <div class="contact-cards__grid">
          @for (card of contactCards; track card.title) {
            <div class="contact-card" [class]="'contact-card--' + card.color">
              <div class="contact-card__icon">{{ card.icon }}</div>
              <h3 class="contact-card__title">{{ card.title }}</h3>
              <p class="contact-card__desc">{{ card.desc }}</p>
              <a [href]="card.href" [target]="card.external ? '_blank' : '_self'"
                 [rel]="card.external ? 'noopener noreferrer' : ''"
                 class="contact-card__link">
                {{ card.action }}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          }
        </div>
      </section>

      <!-- Main Contact Section -->
      <section class="container contact-main section">
        <div class="contact-main__grid">

          <!-- Form -->
          <div class="contact-form-wrapper">
            <div class="contact-form-header">
              <h2 class="contact-form-header__title">أرسل لنا رسالة</h2>
              <p class="contact-form-header__sub">سنرد عليك خلال 24 ساعة</p>
            </div>

            @if (submitted()) {
              <div class="success-message animate-fadeInUp">
                <div class="success-message__icon">✅</div>
                <h3>تم إرسال رسالتك بنجاح!</h3>
                <p>سنتواصل معك قريباً على رقم الهاتف أو البريد الإلكتروني المُدخل.</p>
                <button class="btn btn--primary mt-4" (click)="submitted.set(false)">إرسال رسالة أخرى</button>
              </div>
            } @else {
              <form class="contact-form animate-fadeInUp" (submit)="onSubmit($event)" #contactForm="ngForm" novalidate>
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label" for="fullName">الاسم الكامل *</label>
                    <div class="input-wrapper">
                      <span class="input-icon">👤</span>
                      <input type="text" id="fullName" name="fullName" [(ngModel)]="formData.name"
                             class="form-input" placeholder="أدخل اسمك الكامل" required #nameInput="ngModel" />
                    </div>
                    @if (nameInput.invalid && nameInput.touched) {
                      <span class="form-error">الرجاء إدخال اسمك الكامل</span>
                    }
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="contactInfo">البريد أو رقم الهاتف *</label>
                    <div class="input-wrapper">
                      <span class="input-icon">📱</span>
                      <input type="text" id="contactInfo" name="contactInfo" [(ngModel)]="formData.contact"
                             class="form-input" placeholder="وسيلة للتواصل معك" required #contactInput="ngModel" dir="ltr" />
                    </div>
                    @if (contactInput.invalid && contactInput.touched) {
                      <span class="form-error">الرجاء إدخال وسيلة تواصل صالحة</span>
                    }
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="subject">الموضوع *</label>
                  <div class="input-wrapper">
                    <span class="input-icon">📋</span>
                    <select id="subject" name="subject" [(ngModel)]="formData.subject" class="form-input" required #subjectInput="ngModel">
                      <option value="" disabled>اختر موضوع الرسالة</option>
                      <option value="support">دعم فني</option>
                      <option value="sales">استفسار عن دورة</option>
                      <option value="teacher">طلب الانضمام كأستاذ</option>
                      <option value="partnership">شراكة ومشاريع</option>
                      <option value="other">أخرى</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="message">رسالتك *</label>
                  <textarea id="message" name="message" [(ngModel)]="formData.message"
                            class="form-input form-textarea" rows="5"
                            placeholder="كيف يمكننا مساعدتك؟ اشرح طلبك بالتفصيل..." required #msgInput="ngModel">
                  </textarea>
                  <div class="textarea-counter">{{ formData.message.length }} / 500</div>
                  @if (msgInput.invalid && msgInput.touched) {
                    <span class="form-error">الرجاء كتابة رسالتك</span>
                  }
                </div>

                <button type="submit" class="btn btn--primary btn--full btn--lg" [disabled]="isSubmitting()">
                  @if (isSubmitting()) {
                    <span class="btn-spinner"></span>
                    جاري الإرسال...
                  } @else {
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    إرسال الرسالة
                  }
                </button>
              </form>
            }
          </div>

          <!-- Info Sidebar -->
          <aside class="contact-info">
            <div class="contact-info__card">
              <h3 class="contact-info__title">معلومات التواصل</h3>
              <div class="contact-info__items">
                @for (item of infoItems; track item.label) {
                  <div class="contact-info__item">
                    <div class="contact-info__item-icon">{{ item.icon }}</div>
                    <div class="contact-info__item-content">
                      <div class="contact-info__item-label">{{ item.label }}</div>
                      <a [href]="item.href" [target]="item.external ? '_blank' : '_self'"
                         [rel]="item.external ? 'noopener noreferrer' : ''"
                         class="contact-info__item-value" [dir]="item.dir || 'rtl'">{{ item.value }}</a>
                    </div>
                  </div>
                }
              </div>
            </div>

            <div class="contact-info__card contact-info__card--whatsapp">
              <div class="contact-info__wa-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h4>تواصل سريع عبر واتساب</h4>
              <p>للردود الفورية والمتابعة المباشرة</p>
              <a href="https://wa.me/21620663043" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--full">
                ابدأ محادثة الآن
              </a>
            </div>

            <div class="contact-info__hours">
              <h4>ساعات العمل</h4>
              <div class="hours-list">
                <div class="hours-item">
                  <span>الإثنين – السبت</span>
                  <span class="hours-time">08:00 ص – 06:00 م</span>
                </div>
                <div class="hours-item">
                  <span>الأحد</span>
                  <span class="hours-closed">مغلق</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-page {
      padding-top: 72px;
      min-height: 100vh;
      background: var(--color-bg);
    }

    /* Hero */
    .contact-hero {
      position: relative;
      background: var(--gradient-hero);
      padding: 5rem 0 6rem;
      overflow: hidden;
      text-align: center;

      &__bg { position: absolute; inset: 0; pointer-events: none; }
      &__blob {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.3;
        &--1 { width: 400px; height: 400px; background: #3B82F6; top: -100px; left: -50px; animation: float 6s ease-in-out infinite; }
        &--2 { width: 300px; height: 300px; background: #7C3AED; bottom: 0; right: -50px; animation: float 8s ease-in-out infinite reverse; }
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

    /* Contact Cards */
    .contact-cards__grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      @media (max-width: 768px) { grid-template-columns: 1fr; }
    }

    .contact-card {
      padding: 2rem;
      border-radius: 1.25rem;
      border: 1px solid var(--color-border);
      background: var(--color-surface);
      box-shadow: var(--shadow-sm);
      text-align: center;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 4px;
        border-radius: 1.25rem 1.25rem 0 0;
      }

      &--blue::before { background: linear-gradient(135deg, #2563EB, #7C3AED); }
      &--green::before { background: linear-gradient(135deg, #25D366, #059669); }
      &--orange::before { background: linear-gradient(135deg, #F59E0B, #EF4444); }

      &:hover {
        transform: translateY(-6px);
        box-shadow: var(--shadow-lg);
      }

      &__icon { font-size: 2.75rem; margin-bottom: 1rem; }
      &__title { font-size: 1.1rem; font-weight: 800; margin-bottom: 0.5rem; }
      &__desc { font-size: 0.875rem; color: var(--color-text-secondary); margin-bottom: 1.25rem; line-height: 1.6; }
      &__link {
        display: inline-flex; align-items: center; gap: 0.5rem;
        font-size: 0.875rem; font-weight: 700; color: var(--color-primary);
        text-decoration: none; transition: gap 0.2s;
        &:hover { gap: 0.75rem; }
      }
    }

    /* Main Contact Section */
    .contact-main__grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 2.5rem;
      align-items: start;
      @media (max-width: 1023px) { grid-template-columns: 1fr; }
    }

    /* Form */
    .contact-form-wrapper {
      background: var(--color-surface);
      border-radius: 1.5rem;
      border: 1px solid var(--color-border);
      padding: 2.5rem;
      box-shadow: var(--shadow-md);
    }

    .contact-form-header {
      margin-bottom: 2rem;
      &__title { font-size: 1.5rem; font-weight: 900; margin-bottom: 0.25rem; }
      &__sub { font-size: 0.875rem; color: var(--color-text-muted); }
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      @media (max-width: 600px) { grid-template-columns: 1fr; }
    }

    .form-group { margin-bottom: 1.25rem; }
    .form-label { display: block; font-size: 0.875rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--color-text-primary); }

    .input-wrapper {
      position: relative;
      .input-icon {
        position: absolute;
        right: 0.875rem;
        top: 50%;
        transform: translateY(-50%);
        font-size: 1rem;
        pointer-events: none;
        z-index: 1;
      }
    }

    .form-input {
      width: 100%;
      padding: 0.875rem 2.75rem 0.875rem 1rem;
      border: 1.5px solid var(--color-border);
      border-radius: 0.75rem;
      background: var(--color-bg);
      color: var(--color-text-primary);
      font-family: inherit;
      font-size: 0.95rem;
      transition: all 0.2s ease;
      appearance: none;
      -webkit-appearance: none;

      &:focus {
        outline: none;
        border-color: var(--color-primary);
        background: var(--color-surface);
        box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
      }

      &::placeholder { color: var(--color-text-muted); }
    }

    select.form-input { padding-left: 2.5rem; cursor: pointer; }

    .form-textarea {
      resize: vertical;
      min-height: 140px;
      padding-top: 0.875rem;
    }

    .textarea-counter {
      font-size: 0.75rem;
      color: var(--color-text-muted);
      text-align: left;
      margin-top: 0.25rem;
    }

    .form-error { font-size: 0.78rem; color: var(--color-danger); margin-top: 0.25rem; display: block; }

    .btn-spinner {
      width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    /* Success Message */
    .success-message {
      text-align: center;
      padding: 3rem 2rem;
      &__icon { font-size: 4rem; margin-bottom: 1rem; }
      h3 { font-size: 1.5rem; font-weight: 900; margin-bottom: 0.75rem; color: var(--color-success); }
      p { color: var(--color-text-secondary); line-height: 1.7; }
    }

    /* Sidebar */
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;

      &__card {
        background: var(--color-surface);
        border-radius: 1.25rem;
        border: 1px solid var(--color-border);
        padding: 1.75rem;
        box-shadow: var(--shadow-sm);

        &--whatsapp {
          background: linear-gradient(135deg, #25D366, #128C7E);
          border-color: transparent;
          color: white;
          text-align: center;

          h4 { font-size: 1rem; font-weight: 800; margin-bottom: 0.375rem; color: white; }
          p { font-size: 0.875rem; opacity: 0.85; margin-bottom: 1.25rem; }
        }
      }

      &__wa-icon {
        width: 64px; height: 64px;
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 1rem;
        color: white;
      }

      &__title {
        font-size: 1rem;
        font-weight: 800;
        margin-bottom: 1.25rem;
        padding-bottom: 0.75rem;
        border-bottom: 1px solid var(--color-border);
      }

      &__items { display: flex; flex-direction: column; gap: 1rem; }

      &__item {
        display: flex;
        align-items: flex-start;
        gap: 0.875rem;
      }

      &__item-icon {
        font-size: 1.25rem;
        width: 40px; height: 40px;
        background: rgba(37, 99, 235, 0.08);
        border-radius: 0.625rem;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0;
      }

      &__item-label {
        font-size: 0.7rem;
        color: var(--color-text-muted);
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        margin-bottom: 0.125rem;
      }

      &__item-value {
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--color-text-primary);
        text-decoration: none;
        transition: color 0.2s;
        &:hover { color: var(--color-primary); }
      }

      &__hours {
        background: var(--color-surface);
        border-radius: 1.25rem;
        border: 1px solid var(--color-border);
        padding: 1.5rem;

        h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 1rem; }
      }
    }

    .hours-list { display: flex; flex-direction: column; gap: 0.625rem; }
    .hours-item {
      display: flex; justify-content: space-between; align-items: center;
      font-size: 0.875rem; color: var(--color-text-secondary);
    }
    .hours-time { font-weight: 700; color: var(--color-success); }
    .hours-closed { font-weight: 700; color: var(--color-danger); }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }
  `]
})
export class ContactComponent {
  submitted = signal(false);
  isSubmitting = signal(false);

  formData = {
    name: '',
    contact: '',
    subject: '',
    message: ''
  };

  readonly contactCards = [
    {
      icon: '📞',
      title: 'اتصل بنا مباشرة',
      desc: 'متاحون للرد من الإثنين إلى السبت من 8:00 ص إلى 6:00 م',
      href: 'tel:+21620663043',
      action: '+216 20 663 043',
      external: false,
      color: 'blue'
    },
    {
      icon: '💬',
      title: 'واتساب',
      desc: 'تواصل معنا فوراً عبر واتساب للردود السريعة والمساعدة الفورية',
      href: 'https://wa.me/21620663043',
      action: 'ابدأ محادثة',
      external: true,
      color: 'green'
    },
    {
      icon: '📧',
      title: 'البريد الإلكتروني',
      desc: 'للاستفسارات الرسمية والتعاون، نرد خلال 24 ساعة',
      href: 'mailto:contact@platformy.tn',
      action: 'contact@platformy.tn',
      external: false,
      color: 'orange'
    }
  ];

  readonly infoItems = [
    { icon: '📞', label: 'الهاتف', value: '+216 20 663 043', href: 'tel:+21620663043', external: false, dir: 'ltr' },
    { icon: '💬', label: 'واتساب', value: '+216 20 663 043', href: 'https://wa.me/21620663043', external: true, dir: 'ltr' },
    { icon: '📧', label: 'البريد الإلكتروني', value: 'contact@platformy.tn', href: 'mailto:contact@platformy.tn', external: false, dir: 'ltr' },
  ];

  onSubmit(e: Event): void {
    e.preventDefault();
    if (!this.formData.name || !this.formData.contact || !this.formData.message) return;
    
    this.isSubmitting.set(true);
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitted.set(true);
      this.formData = { name: '', contact: '', subject: '', message: '' };
    }, 1500);
  }
}
