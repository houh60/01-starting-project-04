import { Routes } from '@angular/router';
import { SearchComponent } from './Karat/search/search.component';
import { AuthComponent } from './auth/auth.component';
import { asyncPermissionGuard } from './Karat/route.guard';
import { Search02Component } from './Karat/search02/search02.component';
import { Search03Component } from './Karat/search03/search03.component';
import { asyncPermissionGuard04 } from './Karat/route.guard04';
import { Search04Component } from './Karat/search04/search04.component';
import { asyncPermissionGuard05 } from './Karat/route.guard05';
import { Search05Component } from './Karat/search05/search05.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthComponent,
  },
  {
    path: 'login',
    component: AuthComponent,
  },
  {
    path: 'search',
    component: Search05Component,
    canActivate: [asyncPermissionGuard05],
  },
  {
    path: 'unauthorized',
    component: AuthComponent,
  },
];
