import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { environment } from 'src/environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  if (auth.token && req.url.startsWith(`${environment.apiUrl}/`)) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${auth.token}`,
      },
    });
  }

  return next(req);
};
