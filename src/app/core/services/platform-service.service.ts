import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PlatformService } from '../models/models';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PlatformServiceService {
  private readonly dataUrl = 'assets/data/services.json';
  private readonly http = inject(HttpClient);
  private readonly services$ = this.http.get<PlatformService[]>(this.dataUrl).pipe(shareReplay(1));

  getAllServices(): Observable<PlatformService[]> {
    return this.services$;
  }

  getServiceById(id: string): Observable<PlatformService | undefined> {
    return this.services$.pipe(map(ss => ss.find(s => s.id === id)));
  }

  getFeaturedServices(): Observable<PlatformService[]> {
    return this.services$.pipe(map(ss => ss.filter(s => s.featured)));
  }
}
