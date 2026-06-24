import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Testimonial } from '../models/models';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TestimonialService {
  private readonly dataUrl = 'assets/data/testimonials.json';
  private readonly http = inject(HttpClient);
  private readonly testimonials$ = this.http.get<Testimonial[]>(this.dataUrl).pipe(shareReplay(1));

  getAllTestimonials(): Observable<Testimonial[]> {
    return this.testimonials$;
  }
}
