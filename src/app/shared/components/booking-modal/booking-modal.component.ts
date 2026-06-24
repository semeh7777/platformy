import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { BookingService } from '../../../core/services/booking.service';
import { BookingRequest } from '../../../core/models/models';

type PaymentMethod = 'D17' | 'carte-postale' | 'cash';

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    @if (bookingService.isModalOpen()) {
      <!-- Backdrop -->
      <div class="modal-backdrop animate-fadeIn" (click)="close()" role="presentation" aria-hidden="true"></div>

      <!-- Modal -->
      <div class="booking-modal animate-slideInModal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <!-- Header -->
        <div class="booking-modal__header">
          <div>
            <h2 class="booking-modal__title" id="modal-title">
              @switch (bookingService.bookingStep()) {
                @case (1) { 📋 تفاصيل الحجز }
                @case (2) { 💳 طريقة الدفع }
                @case (3) { 🔐 تأكيد الدفع }
                @case (4) { ✅ تم الحجز بنجاح! }
              }
            </h2>
            <p class="booking-modal__subtitle">
              {{ stepSubtitle }}
            </p>
          </div>
          <button class="booking-modal__close" (click)="close()" aria-label="إغلاق النافذة">✕</button>
        </div>

        <!-- Step Indicator -->
        @if (bookingService.bookingStep() < 4) {
          <div class="booking-modal__steps" role="progressbar" [attr.aria-valuenow]="bookingService.bookingStep()" aria-valuemin="1" aria-valuemax="3">
            @for (s of [1,2,3]; track s) {
              <div class="booking-modal__step" [class.active]="bookingService.bookingStep() >= s" [class.current]="bookingService.bookingStep() === s">
                <span class="booking-modal__step-num">{{ s }}</span>
                <span class="booking-modal__step-label">{{ stepLabels[s-1] }}</span>
              </div>
              @if (s < 3) {
                <div class="booking-modal__step-line" [class.active]="bookingService.bookingStep() > s"></div>
              }
            }
          </div>
        }

        <!-- Step 1: Student Details -->
        @if (bookingService.bookingStep() === 1) {
          <form [formGroup]="detailsForm" (ngSubmit)="submitDetails()" class="booking-modal__form" novalidate>
            <div class="form-group">
              <label for="studentName" class="form-label">الاسم الكامل <span class="required">*</span></label>
              <input id="studentName" type="text" formControlName="studentName" class="form-input"
                     [class.error]="isInvalid('studentName')" placeholder="أدخل اسمك الكامل" autocomplete="name"/>
              @if (isInvalid('studentName')) {
                <span class="form-error">الاسم الكامل مطلوب (٣ أحرف على الأقل)</span>
              }
            </div>

            <div class="form-group">
              <label for="studentPhone" class="form-label">رقم الهاتف <span class="required">*</span></label>
              <input id="studentPhone" type="tel" formControlName="studentPhone" class="form-input"
                     [class.error]="isInvalid('studentPhone')" placeholder="2X XXX XXX" dir="ltr" autocomplete="tel"/>
              @if (isInvalid('studentPhone')) {
                <span class="form-error">أدخل رقم هاتف تونسي صحيح</span>
              }
            </div>

            <div class="form-group">
              <label for="studentEmail" class="form-label">البريد الإلكتروني</label>
              <input id="studentEmail" type="email" formControlName="studentEmail" class="form-input"
                     [class.error]="isInvalid('studentEmail')" placeholder="example@email.com" dir="ltr" autocomplete="email"/>
              @if (isInvalid('studentEmail')) {
                <span class="form-error">أدخل بريداً إلكترونياً صحيحاً</span>
              }
            </div>

            <div class="form-group">
              <label for="notes" class="form-label">ملاحظات إضافية</label>
              <textarea id="notes" formControlName="notes" class="form-input form-textarea" rows="3"
                        placeholder="أي معلومات إضافية تريد إضافتها..."></textarea>
            </div>

            <!-- Amount -->
            <div class="booking-modal__amount">
              <span>المبلغ الإجمالي:</span>
              <strong>{{ bookingService.currentBooking()?.totalAmount ?? 0 }} د.ت</strong>
            </div>

            <div class="booking-modal__actions">
              <button type="button" class="btn btn--ghost" (click)="close()">إلغاء</button>
              <button type="submit" class="btn btn--primary" [disabled]="detailsForm.invalid">
                التالي — اختر طريقة الدفع ←
              </button>
            </div>
          </form>
        }

        <!-- Step 2: Payment Method -->
        @if (bookingService.bookingStep() === 2) {
          <div class="booking-modal__payment-methods">
            <p class="booking-modal__payment-hint">اختر طريقة الدفع المناسبة لك:</p>

            <!-- D17 -->
            <button class="payment-option" [class.selected]="selectedPayment() === 'D17'"
                    (click)="selectPayment('D17')" type="button" [attr.aria-pressed]="selectedPayment() === 'D17'">
              <div class="payment-option__icon">📱</div>
              <div class="payment-option__info">
                <strong>D17 — محفظة رقمية</strong>
                <span>ادفع بسهولة عبر تطبيق D17 (بريد تونس)</span>
              </div>
              <div class="payment-option__check">@if (selectedPayment() === 'D17') { ✓ }</div>
            </button>

            <!-- Carte Postale -->
            <button class="payment-option" [class.selected]="selectedPayment() === 'carte-postale'"
                    (click)="selectPayment('carte-postale')" type="button">
              <div class="payment-option__icon">🏦</div>
              <div class="payment-option__info">
                <strong>كارت بريد تونس (CCP)</strong>
                <span>حساب بريدي جاري عبر بريد تونس</span>
              </div>
              <div class="payment-option__check">@if (selectedPayment() === 'carte-postale') { ✓ }</div>
            </button>

            <!-- Cash -->
            <button class="payment-option" [class.selected]="selectedPayment() === 'cash'"
                    (click)="selectPayment('cash')" type="button">
              <div class="payment-option__icon">💵</div>
              <div class="payment-option__info">
                <strong>الدفع نقداً</strong>
                <span>ادفع عند حضور الجلسة الأولى</span>
              </div>
              <div class="payment-option__check">@if (selectedPayment() === 'cash') { ✓ }</div>
            </button>

            <div class="booking-modal__actions">
              <button class="btn btn--ghost" (click)="bookingService.prevStep()">← رجوع</button>
              <button class="btn btn--primary" (click)="submitPaymentMethod()" [disabled]="!selectedPayment()">
                التالي — تأكيد الدفع ←
              </button>
            </div>
          </div>
        }

        <!-- Step 3: Payment Details -->
        @if (bookingService.bookingStep() === 3) {
          <div class="booking-modal__payment-form">

            @if (selectedPayment() === 'D17') {
              <div class="payment-info-box payment-info-box--d17">
                <h4>💳 بيانات الدفع عبر D17</h4>
                <form [formGroup]="d17Form" (ngSubmit)="submitPayment()" novalidate>
                  <div class="form-group">
                    <label for="d17Phone" class="form-label">رقم هاتف D17 <span class="required">*</span></label>
                    <input id="d17Phone" type="tel" formControlName="phoneNumber" class="form-input"
                           placeholder="مثال: 20663043" dir="ltr"/>
                    <small class="form-hint">سيتم إرسال طلب الدفع على هذا الرقم عبر تطبيق D17</small>
                  </div>
                  <div class="payment-summary">
                    <span>المبلغ المستحق:</span>
                    <strong class="payment-amount">{{ bookingService.currentBooking()?.totalAmount }} د.ت</strong>
                  </div>
                  <div class="booking-modal__actions">
                    <button type="button" class="btn btn--ghost" (click)="bookingService.prevStep()">← رجوع</button>
                    <button type="submit" class="btn btn--primary" [disabled]="d17Form.invalid">
                      ✅ تأكيد الحجز والدفع
                    </button>
                  </div>
                </form>
              </div>
            }

            @if (selectedPayment() === 'carte-postale') {
              <div class="payment-info-box payment-info-box--ccp">
                <h4>🏦 الدفع عبر كارت بريد تونس</h4>
                <form [formGroup]="ccpForm" (ngSubmit)="submitPayment()" novalidate>
                  <div class="form-group">
                    <label for="ccpNumber" class="form-label">رقم الحساب البريدي (CCP) <span class="required">*</span></label>
                    <input id="ccpNumber" type="text" formControlName="ccpNumber" class="form-input"
                           placeholder="مثال: 12345678-67" dir="ltr"/>
                  </div>
                  <div class="form-group">
                    <label for="ccpName" class="form-label">اسم صاحب الحساب <span class="required">*</span></label>
                    <input id="ccpName" type="text" formControlName="accountName" class="form-input"
                           placeholder="الاسم على البطاقة"/>
                  </div>
                  <div class="payment-summary">
                    <span>المبلغ المستحق:</span>
                    <strong class="payment-amount">{{ bookingService.currentBooking()?.totalAmount }} د.ت</strong>
                  </div>
                  <div class="booking-modal__actions">
                    <button type="button" class="btn btn--ghost" (click)="bookingService.prevStep()">← رجوع</button>
                    <button type="submit" class="btn btn--primary" [disabled]="ccpForm.invalid">
                      ✅ تأكيد الحجز
                    </button>
                  </div>
                </form>
              </div>
            }

            @if (selectedPayment() === 'cash') {
              <div class="payment-info-box payment-info-box--cash">
                <h4>💵 الدفع نقداً عند الجلسة</h4>
                <p>سيتم التواصل معك لتحديد موعد الجلسة الأولى. ادفع المبلغ مباشرة للأستاذ عند الحضور.</p>
                <div class="payment-summary">
                  <span>المبلغ المستحق:</span>
                  <strong class="payment-amount">{{ bookingService.currentBooking()?.totalAmount }} د.ت</strong>
                </div>
              </div>
              <div class="booking-modal__actions">
                <button class="btn btn--ghost" (click)="bookingService.prevStep()">← رجوع</button>
                <button class="btn btn--primary" (click)="submitPayment()">✅ تأكيد الحجز</button>
              </div>
            }
          </div>
        }

        <!-- Step 4: Confirmation -->
        @if (bookingService.bookingStep() === 4) {
          <div class="booking-modal__confirm">
            <div class="booking-modal__success-icon animate-scaleIn">🎉</div>
            <h3>تم إرسال طلب الحجز بنجاح!</h3>
            <p>سيتواصل معك الأستاذ قريباً لتأكيد الموعد.</p>
            @if (confirmedBooking) {
              <div class="booking-modal__ref">
                <span>رقم المرجع:</span>
                <strong>{{ confirmedBooking.referenceNumber }}</strong>
              </div>
            }
            <a href="https://wa.me/21620663043" target="_blank" rel="noopener noreferrer"
               class="btn btn--whatsapp btn--full mt-3">
              تأكيد الموعد عبر واتساب
            </a>
            <button class="btn btn--ghost btn--full mt-2" (click)="close()">إغلاق</button>
          </div>
        }
      </div>
    }
  `,
  styleUrls: ['./booking-modal.component.scss']
})
export class BookingModalComponent {
  readonly bookingService = inject(BookingService);
  private readonly fb = inject(FormBuilder);

  readonly selectedPayment = signal<PaymentMethod | null>(null);
  confirmedBooking: BookingRequest | null = null;

  readonly stepLabels = ['تفاصيل', 'الدفع', 'التأكيد'];

  get stepSubtitle(): string {
    const map: Record<number, string> = {
      1: 'أدخل بياناتك الشخصية لإتمام الحجز',
      2: 'اختر طريقة الدفع المناسبة',
      3: 'أدخل بيانات الدفع لإتمام العملية',
      4: 'حجزك في انتظار التأكيد من الأستاذ'
    };
    return map[this.bookingService.bookingStep()] ?? '';
  }

  readonly detailsForm = this.fb.group({
    studentName:  ['', [Validators.required, Validators.minLength(3)]],
    studentPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
    studentEmail: ['', [Validators.email]],
    notes:        ['']
  });

  readonly d17Form = this.fb.group({
    phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]]
  });

  readonly ccpForm = this.fb.group({
    ccpNumber:   ['', [Validators.required, Validators.minLength(6)]],
    accountName: ['', [Validators.required, Validators.minLength(3)]]
  });

  isInvalid(field: string): boolean {
    const ctrl = this.detailsForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  submitDetails(): void {
    if (this.detailsForm.invalid) {
      this.detailsForm.markAllAsTouched();
      return;
    }
    const v = this.detailsForm.value;
    this.bookingService.updateBooking({
      studentName:  v.studentName ?? '',
      studentPhone: v.studentPhone ?? '',
      studentEmail: v.studentEmail ?? '',
      notes:        v.notes ?? ''
    });
    this.bookingService.nextStep();
  }

  selectPayment(method: PaymentMethod): void {
    this.selectedPayment.set(method);
  }

  submitPaymentMethod(): void {
    if (!this.selectedPayment()) return;
    this.bookingService.updateBooking({ paymentMethod: this.selectedPayment()! });
    this.bookingService.nextStep();
  }

  submitPayment(): void {
    if (this.selectedPayment() === 'D17' && this.d17Form.invalid) {
      this.d17Form.markAllAsTouched(); return;
    }
    if (this.selectedPayment() === 'carte-postale' && this.ccpForm.invalid) {
      this.ccpForm.markAllAsTouched(); return;
    }
    if (this.selectedPayment() === 'D17') {
      this.bookingService.updateBooking({ paymentDetails: { phoneNumber: this.d17Form.value.phoneNumber ?? '' } });
    }
    if (this.selectedPayment() === 'carte-postale') {
      this.bookingService.updateBooking({ paymentDetails: {
        ccpNumber: this.ccpForm.value.ccpNumber ?? '',
        accountName: this.ccpForm.value.accountName ?? ''
      }});
    }
    this.confirmedBooking = this.bookingService.confirmBooking();
  }

  close(): void {
    this.bookingService.closeModal();
    this.detailsForm.reset();
    this.d17Form.reset();
    this.ccpForm.reset();
    this.selectedPayment.set(null);
    this.confirmedBooking = null;
  }
}
