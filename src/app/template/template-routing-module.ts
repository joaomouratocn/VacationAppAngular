import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout';

const routes: Routes = [
  {path:'pages', 
    component:Layout, 
    children:[
      {
        path:'categories', 
        loadChildren: () => import('../categories/categories-module').then(m => m.CategoriesModule),
        pathMatch:'full'
      },
      {
        path:'places', 
        loadChildren: () => import('../places/places-module').then(m => m.PlacesModule),
        pathMatch:'full'
      },
      {
        path:'galery', 
        loadChildren: () => import('../galery/galery-module').then(m => m.GaleryModule),
        pathMatch:'full'
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TemplateRoutingModule { }
