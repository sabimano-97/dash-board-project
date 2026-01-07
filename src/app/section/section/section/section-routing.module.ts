import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from '../admin/admin.component';
import { UpdateComponent } from '../update/update.component';
import { RegisterComponent } from '../register/register.component';


const routes: Routes = [{ path: '', component: AdminComponent },
{ path: 'update', component: UpdateComponent },
{ path: 'register', component: RegisterComponent }];


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class SectionRoutingModule { }
