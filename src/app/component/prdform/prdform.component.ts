import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IEnumProduct, Iproduct } from 'src/app/modals/ganeric';
import { ProductService } from 'src/app/service/product.service';
import { SnakbarService } from 'src/app/service/snakbar.service';

@Component({
  selector: 'app-prdform',
  templateUrl: './prdform.component.html',
  styleUrls: ['./prdform.component.scss']
})
export class PrdformComponent implements OnInit {

  @ViewChild('productform') productform! : NgForm
  constructor(
    private _prdservice : ProductService,
    private _snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
  }

  onSubmit(){
    if(this.productform.valid){
      let obj :Iproduct = {
        ...this.productform.value, pId : Date.now().toString(), pStatus : IEnumProduct.Inprogress
      }

      this._prdservice.Addproduct(obj).subscribe(res => {
        this._snakbar.Opensnakbar(res.msg)
        this.productform.reset()
      }
      )
    }
  }
}
