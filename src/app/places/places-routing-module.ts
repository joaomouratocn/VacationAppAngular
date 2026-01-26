import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Place } from './place/place';

const routes: Routes = [
  {path:'', component:Place, pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlacesRoutingModule { }
