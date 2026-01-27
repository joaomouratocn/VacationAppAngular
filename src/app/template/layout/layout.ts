import { Component } from '@angular/core';
import { LayoutProps } from '../layout/layout-props';
import { ActivatedRoute, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuthgoogleService } from '../../authgoogle-service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  props: LayoutProps = { title: '', subTitle: '' };

  constructor(
    private router: Router,
    private actRouter: ActivatedRoute,
    private logoutService: AuthgoogleService,
  ) {}

  ngOnInit() {
    this.router.events
      .pipe(
        filter(() => this.actRouter.firstChild !== null),
        map(() => this.getLayoutProps()),
      )
      .subscribe((props: LayoutProps) => (this.props = props));
  }

  getLayoutProps(): LayoutProps {
    let childRoute = this.actRouter.firstChild;
    while (childRoute?.firstChild) {
      childRoute = childRoute.firstChild;
    }

    return childRoute?.snapshot.data as LayoutProps;
  }

  logout() {
    this.logoutService.logout();
  }
}
