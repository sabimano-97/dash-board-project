import { Component } from '@angular/core';
import { UserService } from 'src/app/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private service: UserService,
    private route: Router
  ) {
    this.service.getData().subscribe((res) => { this.mailbox = res })
  }

  username: any
  password: any

  mailbox: any

  login() {
    let current = this.mailbox.find((temp: any) => temp.username === this.username && temp.password === this.password)
    if (current) {
      localStorage.setItem('tok', 'true')
      this.service.postman(current)
      this.route.navigateByUrl('/dash')
      this.username = ""
      this.password = ""
    }
    else {
      alert("Invalid Username or Password")
    }
  }
}
