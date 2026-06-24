import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category } from '../models/models';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly dataUrl = 'assets/data/categories.json';
  private readonly http = inject(HttpClient);
  private readonly categories$ = this.http.get<Category[]>(this.dataUrl).pipe(shareReplay(1));

  getAllCategories(): Observable<Category[]> {
    return this.categories$;
  }
}
