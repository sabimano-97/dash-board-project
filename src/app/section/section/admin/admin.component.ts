import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {
  constructor(private route: Router) { }
  register() {
    this.route.navigateByUrl('section/register')
  }
  update() { this.route.navigateByUrl('/update') }
}
