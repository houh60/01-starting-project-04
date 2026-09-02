import { inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Router, UrlTree } from '@angular/router';
import { firstValueFrom } from 'rxjs';

export const asyncPermissionGuard02 = async (): Promise<boolean | UrlTree> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const hasPermission = await firstValueFrom(authService.permissionStream$);

  return hasPermission || router.parseUrl('unauthorized');
};
