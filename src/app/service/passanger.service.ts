import { Injectable } from '@angular/core';
import { Ipass, Ires } from '../modals/ganeric';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassangerService {

  passengerArr: Array<Ipass> = [
    {
      id: "1",
      fullname: 'Stephen',
      ckeckedIn: true,
      checkInDate: 11234567899,
      children: null
    },
    {
      id: "2",
      fullname: 'Rose',
      ckeckedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chioe', age: 7 }
      ]
    },
    {
      id: "3",
      fullname: 'john',
      ckeckedIn: false,
      checkInDate: 18765421,
      children: null
    },
    {
      id: "2",
      fullname: 'may',
      ckeckedIn: true,
      checkInDate: null,
      children: [
        { name: 'hdd', age: 14 },
        { name: 'fsd', age: 6 }
      ]
    }
  ]
  constructor() { }

  getdata(): Observable<Ipass[]> {
    return of(this.passengerArr)
  }


  Addpass(pass : Ipass) : Observable<Ires<Ipass>>{
    let getindex = this.passengerArr.findIndex(ele => ele.id === pass.id)
    this.passengerArr[getindex] = pass

    return of({
      msg : `The pass with id ${pass.id} is Updated Successfully!!!`,
      data : pass
    })
  }

  removepass(id : string): Observable<Ires<Ipass>>{
    let geindex = this.passengerArr.findIndex(ele=> ele.id === id)
    let pass = this.passengerArr.splice(geindex, 1)

    return of({
      msg : `The pass with id ${pass[0].id} is Removed Successfully!!!`,
      data : pass[0]
    })
  }
}
