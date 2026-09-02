import { inject, Injectable, signal } from '@angular/core';

import { Permission } from './auth.model';
import { Router, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  activePermission = signal<Permission>('guest');
  router = inject(Router);
  loggedIn = false;
  permissionStream$!: Observable<boolean | UrlTree>;

  authenticate(email: string, password: string) {
    console.log('email: ', email);
    console.log('password: ', password);
    if (email === 'williamhou38@yahoo.com' && password === '123') {
      this.activePermission.set('admin');
      this.loggedIn = true;
      this.permissionStream$ = of(true);
    } else if (email === 'user@example.com' && password === 'user') {
      this.activePermission.set('user');
      this.loggedIn = true;
      this.permissionStream$ = of(true);
    } else {
      this.activePermission.set('guest');
      this.loggedIn = false;
      this.permissionStream$ = of(false);
      console.log('email: ', email);
      console.log('password: ', password);
    }
  }

  isLoggedIn() {
    return this.permissionStream$;
  }

  logout() {
    this.activePermission.set('guest');
  }
}
