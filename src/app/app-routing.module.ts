import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginGuard } from './login.guard';

const routes: Routes = [
  { path: '', loadChildren: () => import('src/app/login/login/login.module').then(m => m.LoginModule) },
  { path: 'dash', loadChildren: () => import('src/app/dash/dash/dash.module').then(m => m.DashModule),canActivate:[LoginGuard] },
  {
    path: 'section', loadChildren: () => import('src/app/section/section/section.module').then(m => m.SectionModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
