import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Si el usuario tiene el token falso en localStorage, lo dejamos pasar
  if (authService.isLoggedIn()) {
    return true;
  } else {
    // Si no, lo pateamos de vuelta a la pantalla de login
    router.navigate(['/login']);
    return false;
  }
};