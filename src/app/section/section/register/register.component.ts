import { Component } from '@angular/core';
import { UserService } from 'src/app/user.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  empData: FormGroup
  isEdit: boolean = false
  editId: any

  constructor(private fb: FormBuilder,
    private service: UserService,
    private route: Router
  ) {
    this.empData = this.fb.group({
      name: [''],
      employeeId: [''],
      jobTitle: [''],
      department: [''],
      dateOfJoining: [''],
      username: [''],
      password: [''],
      email: [''],
      mobile: ['']
    })
  }

  ngOnInit(): void {
    this.service.editUser.subscribe((res: any) => {
      if (res) {
        this.isEdit = true;
        this.editId = res.id;
        this.empData.patchValue(res)
      }
    })
  }

  submit() {
    if (!this.editId) {
      this.service.sendData(this.empData.value).subscribe(() => {
        this.empData.reset()
        this.route.navigateByUrl('/section')
      })

    }
    else {
      this.service.updateData(this.empData.value, this.editId).subscribe(() => {
        this.empData.reset()
        this.route.navigateByUrl('/update')
      })
    }
  }
}
