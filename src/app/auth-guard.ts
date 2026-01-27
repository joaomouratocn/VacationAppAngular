import { CanActivateFn, Router } from '@angular/router';
import { AuthgoogleService } from './authgoogle-service';
import { inject } from '@angular/core';
import { ProfileModel } from './home-page/profile-model';

export const authGuard: CanActivateFn = (route, state) => {
  const loginService: AuthgoogleService = inject(AuthgoogleService);
  const router: Router = inject(Router);

  const loggedProfile: ProfileModel = loginService.getLoggedProfile();

  if (loggedProfile) {
    return true;
  }

  router.navigate(['']);

  return false;
};
