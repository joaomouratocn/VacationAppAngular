import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PlacesRoutingModule } from './places-routing-module';
import { Place } from './place/place';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    Place,
  ],
  imports: [
    CommonModule,
    PlacesRoutingModule,
    ReactiveFormsModule
  ]
})
export class PlacesModule { }
