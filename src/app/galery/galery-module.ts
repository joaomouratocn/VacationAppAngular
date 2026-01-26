import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GaleryRoutingModule } from './galery-routing-module';
import { Galery } from './galery/galery';
import { ɵInternalFormsSharedModule, ReactiveFormsModule, FormsModule } from '@angular/forms';

@NgModule({
  declarations: [Galery],
  imports: [CommonModule, GaleryRoutingModule, FormsModule],
})
export class GaleryModule {}
