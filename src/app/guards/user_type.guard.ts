import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userTypeGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userData = localStorage.getItem('user');
  if (!userData) {
    router.navigate(['/login']);
    return false;
  }

  let user: any;
  try {
    user = JSON.parse(userData);
  } catch (e) {
    router.navigate(['/login']);
    return false;
  }

  if (!user || !user.user_type) {
    router.navigate(['/login']);
    return false;
  }

  const userType = user.user_type;

  if (state.url.includes('/attendance')) {
    if (userType === 'teacher') {
      return true;
    } else if (userType === 'intitute') {
      router.navigate(['/home']);
      return false;
    } else {
      router.navigate(['/login']);
      return false;
    }
  }

  if (userType === 'intitute') {
    return true;
  }

  router.navigate(['/login']);
  return false;
};