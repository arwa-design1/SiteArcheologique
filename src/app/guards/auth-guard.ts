import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
const router = inject(Router);
  const isLogged = localStorage.getItem('isLogged')=== 'true'; 

  if (isLogged) {
    return true;
  } else {
    router.navigate(['/admin/login']);
    return false;
  }};
