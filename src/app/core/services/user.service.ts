import { Injectable, inject } from '@angular/core';
import { Firestore, doc, setDoc, getDoc, docData } from '@angular/fire/firestore';
import { Observable, from, of } from 'rxjs';
import { UserProfile } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private firestore = inject(Firestore);

  constructor() {}

  /**
   * Save or update user profile
   */
  saveUserProfile(user: UserProfile): Observable<void> {
    const userRef = doc(this.firestore, `users/${user.uid}`);
    return from(setDoc(userRef, user, { merge: true }));
  }

  /**
   * Get user profile by uid
   */
  getUserProfile(uid: string): Observable<UserProfile | undefined> {
    const userRef = doc(this.firestore, `users/${uid}`);
    return docData(userRef, { idField: 'uid' }) as Observable<UserProfile | undefined>;
  }
}
