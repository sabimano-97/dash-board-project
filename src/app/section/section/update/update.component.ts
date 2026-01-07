import { Component } from '@angular/core';
import { UserService } from 'src/app/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent {
  constructor(private service: UserService,
    private route: Router
  ) { }
  employees: any
  ngOnInit(): void {
    this.data()

  }
  data() {
    this.service.getData().subscribe((res) => { this.employees = res })
  }
  editEmployee(i: any) {
    this.service.editman(i)
    this.route.navigateByUrl('/register')
  }
  deleteEmployee(id: any) {
    this.service.deleteData(id).subscribe((res) => this.data())
  }
}
