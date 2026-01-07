import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/user.service';

@Component({
  selector: 'app-dash',
  templateUrl: './dash.component.html',
  styleUrls: ['./dash.component.css']
})
export class DashComponent {
  selectedDate: any
  currentUser: any
  constructor(private service: UserService,
    private route: Router
  ) {
    this.service.currentUser.subscribe((res) => { this.currentUser = res })
  }
  admin() {
    this.route.navigateByUrl('/section')
  }

  logout() {
    localStorage.removeItem('tok')
    this.route.navigateByUrl('/')
  }

}
