import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Course, CategoryType, LevelType } from '../models/models';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, shareReplay } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

/**
 * CourseService — Repository pattern for courses.
 * Currently backed by local JSON. To integrate a REST API,
 * replace the fetch methods with HttpClient calls — no component changes needed.
 */
@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly dataUrl = 'assets/data/courses.json';
  private readonly http = inject_http();

  /** Cache of all courses from JSON */
  private readonly courses$ = this.http.get<Course[]>(this.dataUrl).pipe(shareReplay(1));

  getAllCourses(): Observable<Course[]> {
    return this.courses$;
  }

  getCourseById(id: string): Observable<Course | undefined> {
    return this.courses$.pipe(map(cs => cs.find(c => c.id === id)));
  }

  getFeaturedCourses(): Observable<Course[]> {
    return this.courses$.pipe(map(cs => cs.filter(c => c.featured)));
  }

  getCoursesByCategory(category: CategoryType): Observable<Course[]> {
    return this.courses$.pipe(map(cs => cs.filter(c => c.category === category)));
  }

  getCoursesByTeacher(teacherId: string): Observable<Course[]> {
    return this.courses$.pipe(map(cs => cs.filter(c => c.teacherId === teacherId)));
  }

  searchCourses(query: string, category?: CategoryType | null, level?: LevelType | null): Observable<Course[]> {
    return this.courses$.pipe(
      map(cs => {
        let results = cs;
        if (query) {
          const q = query.toLowerCase();
          results = results.filter(c =>
            c.title.includes(q) ||
            c.shortDescription.includes(q) ||
            c.tags.some(t => t.includes(q))
          );
        }
        if (category) results = results.filter(c => c.category === category);
        if (level)    results = results.filter(c => c.level === level);
        return results;
      })
    );
  }

  getFreeCourses(): Observable<Course[]> {
    return this.courses$.pipe(map(cs => cs.filter(c => c.isFree)));
  }

  getBestsellers(): Observable<Course[]> {
    return this.courses$.pipe(map(cs => cs.filter(c => c.bestseller)));
  }
}

// Avoid circular DI — lazy inject HttpClient
import { inject } from '@angular/core';
import { HttpClient as _HC } from '@angular/common/http';
function inject_http(): _HC { return inject(_HC); }
