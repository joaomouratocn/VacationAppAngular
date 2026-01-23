import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoriesRoutingModule } from './categories-routing-module';
import { Categories } from './categories/categories';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    Categories
  ],
  imports: [
    CommonModule,
    CategoriesRoutingModule,
    ReactiveFormsModule
  ]
})
export class CategoriesModule { }
