import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './register/register.component';
import { UpdateComponent } from './update/update.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AdminComponent } from './admin/admin.component';
import { SectionRoutingModule } from './section/section-routing.module';



@NgModule({
  declarations: [
    RegisterComponent,
    UpdateComponent,
    AdminComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SectionRoutingModule
  ],
  exports: [
    RegisterComponent,
    UpdateComponent,
    AdminComponent
  ]
})
export class SectionModule { }
