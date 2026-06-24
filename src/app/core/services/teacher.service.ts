import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Teacher, CategoryType } from '../models/models';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TeacherService {
  private readonly dataUrl = 'assets/data/teachers.json';
  private readonly http = inject(HttpClient);
  private readonly teachers$ = this.http.get<Teacher[]>(this.dataUrl).pipe(shareReplay(1));

  getAllTeachers(): Observable<Teacher[]> {
    return this.teachers$;
  }

  getTeacherById(id: string): Observable<Teacher | undefined> {
    return this.teachers$.pipe(map(ts => ts.find(t => t.id === id)));
  }

  getFeaturedTeachers(): Observable<Teacher[]> {
    return this.teachers$.pipe(map(ts => ts.filter(t => t.featured)));
  }

  getTeachersByCategory(category: CategoryType): Observable<Teacher[]> {
    return this.teachers$.pipe(map(ts => ts.filter(t => t.categories.includes(category))));
  }

  searchTeachers(query: string): Observable<Teacher[]> {
    return this.teachers$.pipe(
      map(ts => {
        if (!query) return ts;
        const q = query.toLowerCase();
        return ts.filter(t =>
          t.name.includes(q) ||
          t.subjects.some(s => s.includes(q)) ||
          t.skills.some(s => s.includes(q))
        );
      })
    );
  }
}
