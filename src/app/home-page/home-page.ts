import { Component } from '@angular/core';
import { ProfileModel } from './profile-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  profile: ProfileModel | undefined = { name: 'teste', email: 'teste' };

  constructor(private router: Router) {}

  navigate() {
    this.router.navigate(['/pages/galery']);
  }

  loginWithGoogle() {}

  isLoggedIn() {
    return !!this.profile;
  }
}
