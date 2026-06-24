import { Injectable, inject, signal } from '@angular/core';
import { Auth, authState, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { Observable, from, of, switchMap, catchError, map } from 'rxjs';
import { UserService } from './user.service';
import { UserProfile, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  private userService = inject(UserService);
  private router = inject(Router);

  // Signal holding the current user profile (null if not logged in)
  currentUser = signal<UserProfile | null | undefined>(undefined);

  constructor() {
    // Listen to auth state changes
    authState(this.auth).pipe(
      switchMap(user => {
        if (user) {
          return this.userService.getUserProfile(user.uid);
        } else {
          return of(null);
        }
      })
    ).subscribe(profile => {
      this.currentUser.set(profile);
    });
  }

  login(email: string, password: string): Observable<UserProfile | undefined> {
    return from(signInWithEmailAndPassword(this.auth, email, password)).pipe(
      switchMap(credential => this.userService.getUserProfile(credential.user.uid))
    );
  }

  registerStudent(email: string, password: string, name: string): Observable<any> {
    return from(createUserWithEmailAndPassword(this.auth, email, password)).pipe(
      switchMap(credential => {
        const userProfile: UserProfile = {
          uid: credential.user.uid,
          email: credential.user.email!,
          displayName: name,
          role: 'student',
          createdAt: Date.now()
        };
        return this.userService.saveUserProfile(userProfile).pipe(map(() => credential));
      })
    );
  }

  logout(): Observable<void> {
    return from(signOut(this.auth)).pipe(
      map(() => {
        this.router.navigate(['/']);
      })
    );
  }
}
