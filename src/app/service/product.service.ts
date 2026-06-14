import { Injectable } from '@angular/core';
import { IEnumProduct, Iproduct, Ires } from '../modals/ganeric';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productArr: Array<Iproduct> = [
    {
      pName: 'Samsung M31',
      Pdetail: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus: IEnumProduct.Inprogress,
      pId: '123'
    },
    {
      pName: 'Iphone 16',
      Pdetail: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus: IEnumProduct.Dispatch,
      pId: '1235'
    },

    {
      pName: 'One plus',
      Pdetail: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus: IEnumProduct.Delivered,
      pId: '126663'
    },
  ];
  constructor() { }

  getdata(){
    return of(this.productArr)
  }

  changethestatus(id :string, status : IEnumProduct): Observable<string>{
    let getindex = this.productArr.findIndex(ele => ele.pId === id)
    this.productArr[getindex].pStatus = status

    return of(`The product is ${status}`)
  }

  Addproduct(prd : Iproduct) : Observable<Ires<Iproduct>>{
    this.productArr.push(prd)

    return of({
      msg : `The product with id ${prd.pId} is added successfully!!!`,
      data : prd
    })
  }
}
