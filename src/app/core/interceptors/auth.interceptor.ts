import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL, RUTAS_PUBLICAS_API } from '../config/api.config';
import { SesionService } from '../auth/sesion.service';
import { I18nService } from '../i18n/i18n.service';

/** Adjunta "Accept-Language" (es-419 / en-US) y "Authorization: Bearer <token>" hacia nuestra API. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const apiUrl = inject(API_URL);
  if (!req.url.startsWith(apiUrl)) {
    return next(req);
  }
  const headers: Record<string, string> = {
    'Accept-Language': inject(I18nService).idioma(),
  };
  if (!RUTAS_PUBLICAS_API.some((r) => req.url.endsWith(r))) {
    const token = inject(SesionService).token();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  return next(req.clone({ setHeaders: headers }));
};
