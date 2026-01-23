import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout';

const routes: Routes = [
  {path:'', 
    component:Layout, 
    children:[
      {
        path:'categories', 
        loadChildren: () => import('../categories/categories-module').then(m => m.CategoriesModule)
      }]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TemplateRoutingModule { }
