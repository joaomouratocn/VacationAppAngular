import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GaleryRoutingModule } from './galery-routing-module';
import { Galery } from './galery/galery';
import { ɵInternalFormsSharedModule, ReactiveFormsModule } from "@angular/forms";


@NgModule({
  declarations: [
    Galery
  ],
  imports: [
    CommonModule,
    GaleryRoutingModule,
    ɵInternalFormsSharedModule,
    ReactiveFormsModule
]
})
export class GaleryModule { }
