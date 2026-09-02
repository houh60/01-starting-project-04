import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export const asyncPermissionGuard03 = (): Promise<boolean | UrlTree> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const hasPermission = firstValueFrom(authService.permissionStream$);

  return hasPermission || router.parseUrl('unauthorized');
};
