import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Istd } from 'src/app/modals/ganeric';
import { SnakbarService } from 'src/app/service/snakbar.service';
import { StudentService } from 'src/app/service/student.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-stdlist',
  templateUrl: './stdlist.component.html',
  styleUrls: ['./stdlist.component.scss']
})
export class StdlistComponent implements OnInit {

  stddata! : Istd[]
  constructor(
    private _stdservice : StudentService,
    private _snakbar : SnakbarService,
    private _matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    this.getdata()
  }

  getdata(){
    this._stdservice.getstd().subscribe(res => {
      this.stddata = res
    })
  }

  trafun(index : number, std : Istd){
    return std.id
  }

  onRemove(id :string){
    this._matdilog.open(GetconfirmComponent, {
      width : '500px',
      disableClose : true,
      data : `Are you sure do you want to remove this student whose id is ${id}`
    }).afterClosed().subscribe(res => {
      if(res){
        this._stdservice.Removestd(id).subscribe(res => {
          this._snakbar.Opensnakbar(res.msg)
        })
      }
    })
  }

  onEdit(std : Istd){
    this._stdservice.editstdsubject$.next(std)
  }
}
