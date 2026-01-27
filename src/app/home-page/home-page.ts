import { Component } from '@angular/core';
import { ProfileModel } from './profile-model';
import { Router } from '@angular/router';
import { AuthgoogleService } from '../authgoogle-service';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  profile: ProfileModel | undefined;
  constructor(
    private router: Router,
    private loginService: AuthgoogleService,
  ) {}

  navigate() {
    this.router.navigate(['/pages/galery']);
  }

  loginWithGoogle() {
    this.loginService.login();
  }

  isLoggedIn() {
    const googleData = this.loginService.getLoggedProfile();
    console.log(googleData);
    this.profile = this.loginService.getLoggedProfile();
    return !!this.profile;
  }
}
