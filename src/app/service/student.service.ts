import { Injectable } from '@angular/core';
import { Ires, Istd } from '../modals/ganeric';
import { Observable, of, retry, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  students : Istd[] = [
  {
    id: '1',
    fname: "Rohit",
    lname: "Sharma",
    email: "rohit.sharma@example.com",
    contact: "9876543210",
    isActive: true
  },
  {
    id: '2',
    fname: "Priya",
    lname: "Patil",
    email: "priya.patil@example.com",
    contact: "9876543211",
    isActive: false
  },
  {
    id: '3',
    fname: "Amit",
    lname: "Kumar",
    email: "amit.kumar@example.com",
    contact: "9876543212",
    isActive: true
  },
  {
    id: '4',
    fname: "Sneha",
    lname: "Joshi",
    email: "sneha.joshi@example.com",
    contact: "9876543213",
    isActive: true
  },
  {
    id:'5',
    fname: "Vikas",
    lname: "Deshmukh",
    email: "vikas.deshmukh@example.com",
    contact: "9876543214",
    isActive: false
  }
];
  editstdsubject$ : Subject<Istd> = new Subject<Istd>()
  constructor() { }

  getstd() : Observable<Istd[]>{
    return of(this.students)
  }

  Addstd(std : Istd) : Observable<Ires<Istd>>{
    this.students.push(std)

    return of({
      msg : `The student with id ${std.id} is Added successfully!!`,
      data :std
    })
  }

  Removestd(id : string): Observable<Ires<Istd>>{
    let getindex = this.students.findIndex(ele => ele.id === id)
    let std = this.students.splice(getindex, 1)

    return of({
      msg : `The student with id ${std[0].id} is Removed successfully!!`,
      data :std[0]
    })
  }

  UpdateStd(std : Istd): Observable<Ires<Istd>>{
    let getindex = this.students.findIndex(ele => ele.id === std.id)
    this.students[getindex] = std

    return of({
      msg : `The student with id ${std.id} is Updated successfully!!`,
      data :std
    })
  }
}
