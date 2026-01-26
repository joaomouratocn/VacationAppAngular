import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'categories',
        loadChildren: () =>
          import('../categories/categories-module').then((m) => m.CategoriesModule),
        pathMatch: 'full',
        data: { title: 'Categories', subTitle: 'Register new Categories' },
      },
      {
        path: 'places',
        loadChildren: () => import('../places/places-module').then((m) => m.PlacesModule),
        pathMatch: 'full',
        data: { title: 'Places', subTitle: 'Register new Places' },
      },
      {
        path: 'galery',
        loadChildren: () => import('../galery/galery-module').then((m) => m.GaleryModule),
        pathMatch: 'full',
        data: { title: 'Galeries', subTitle: 'The best places' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TemplateRoutingModule {}
