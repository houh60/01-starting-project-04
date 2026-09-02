import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { firstValueFrom } from 'rxjs';

export const asyncPermissionGuard04 = async (): Promise<boolean | UrlTree> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const hasPermission =
    authService.permissionStream$ &&
    firstValueFrom(authService.permissionStream$);
  console.log('hasPermission: ', hasPermission);

  hasPermission &&
    hasPermission.then((what) => {
      console.log('what: ', what);
    });

  return hasPermission || router.parseUrl('unauthorized');
};
