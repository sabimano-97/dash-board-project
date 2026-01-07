import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashComponent } from './dash.component';

/* Angular Material */
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { DashRoutingModule } from './dash/dash-routing.module';

@NgModule({
  declarations: [
    DashComponent
  ],
  imports: [
    CommonModule,

    /* Angular Material Calendar */
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    DashRoutingModule
  ],
  exports: [
    DashComponent
  ]
})
export class DashModule { }
