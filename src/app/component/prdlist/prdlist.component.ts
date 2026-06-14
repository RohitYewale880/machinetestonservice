import { Component, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from 'src/app/modals/ganeric';
import { ProductService } from 'src/app/service/product.service';
import { SnakbarService } from 'src/app/service/snakbar.service';

@Component({
  selector: 'app-prdlist',
  templateUrl: './prdlist.component.html',
  styleUrls: ['./prdlist.component.scss']
})
export class PrdlistComponent implements OnInit {

  productdata! : Iproduct[]
  status = IEnumProduct
  constructor(
    private _prdservice :ProductService,
    private _snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this._prdservice.getdata().subscribe(res => {
      this.productdata = res
    })
  }

  trafun(index :number, prd : Iproduct){
    return prd.pId
  }

  onClick(id : string, status : IEnumProduct){
    this._prdservice.changethestatus(id, status).subscribe(res => {
      this._snakbar.Opensnakbar(res)
    })
  }
}
