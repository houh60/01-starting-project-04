import { ApplicationConfig, LOCALE_ID } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './routes';
import { registerLocaleData } from '@angular/common';
import localeZh from '@angular/common/locales/zh';
import localeFr from '@angular/common/locales/fr';

registerLocaleData(localeZh, 'zh-CN');
registerLocaleData(localeFr, 'fr-FR');

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(), provideRouter(routes)],
};
