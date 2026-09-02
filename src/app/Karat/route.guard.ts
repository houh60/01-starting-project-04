/*
3. Build a route guard that checks an async permission stream and redirects to a fallback route if unauthorized.
*/
import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export const asyncPermissionGuard = async (): Promise<boolean | UrlTree> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Convert the permission stream to a promise
  const hasPermission = await firstValueFrom(authService.permissionStream$);
  console.log('hasPermission: ', hasPermission);

  // Redirect to fallback route if unauthorized
  return hasPermission || router.parseUrl('/unauthorized');
};
