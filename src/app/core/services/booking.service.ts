import { Injectable, signal, inject } from '@angular/core';
import { BookingRequest } from '../models/models';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly STORAGE_KEY = 'platformy_bookings';
  private readonly storage = inject(StorageService);

  readonly currentBooking = signal<Partial<BookingRequest> | null>(null);
  readonly isModalOpen = signal(false);
  readonly bookingStep = signal<1 | 2 | 3 | 4>(1); // 1=details, 2=slot, 3=payment, 4=confirm

  openBooking(partial: Partial<BookingRequest>): void {
    this.currentBooking.set(partial);
    this.bookingStep.set(1);
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.currentBooking.set(null);
    this.bookingStep.set(1);
  }

  nextStep(): void {
    this.bookingStep.update(s => Math.min(s + 1, 4) as 1 | 2 | 3 | 4);
  }

  prevStep(): void {
    this.bookingStep.update(s => Math.max(s - 1, 1) as 1 | 2 | 3 | 4);
  }

  updateBooking(data: Partial<BookingRequest>): void {
    this.currentBooking.update(b => ({ ...b, ...data }));
  }

  confirmBooking(): BookingRequest {
    const booking = this.currentBooking()!;
    const ref = 'PLT-' + Date.now().toString(36).toUpperCase();
    const confirmed: BookingRequest = {
      ...booking,
      id: crypto.randomUUID(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      referenceNumber: ref,
      studentName: booking.studentName ?? '',
      studentPhone: booking.studentPhone ?? '',
      studentEmail: booking.studentEmail ?? '',
      notes: booking.notes ?? '',
      paymentMethod: booking.paymentMethod ?? 'cash',
      totalAmount: booking.totalAmount ?? 0,
    };

    const existing = this.storage.get<BookingRequest[]>(this.STORAGE_KEY) ?? [];
    this.storage.set(this.STORAGE_KEY, [...existing, confirmed]);
    this.bookingStep.set(4);
    return confirmed;
  }

  getMyBookings(): BookingRequest[] {
    return this.storage.get<BookingRequest[]>(this.STORAGE_KEY) ?? [];
  }
}
