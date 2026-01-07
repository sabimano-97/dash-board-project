import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  sendData(indata: any) {
    return this.http.post('http://localhost:3000/data', indata)
  }
  getData() {
    return this.http.get('http://localhost:3000/data')
  }
  updateData(inData: any, id: any) {
    return this.http.put(`http://localhost:3000/data/${id}`, inData)
  }
  deleteData(id: any) {
    return this.http.delete(`http://localhost:3000/data/${id}`)
  }

  currentUser = new BehaviorSubject("")
  postman(post: any) {
    this.currentUser.next(post)
  }

  editUser = new BehaviorSubject('')
  editman(post: any) {
    this.editUser.next(post)
  }
}
