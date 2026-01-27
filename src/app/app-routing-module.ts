import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { authGuard } from './auth-guard';

const routes: Routes = [
  { path: '', component: HomePage },
  {
    path: 'pages',
    loadChildren: () => import('./template/template-module').then((m) => m.TemplateModule),
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
