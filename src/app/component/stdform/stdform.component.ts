import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/modals/ganeric';
import { SnakbarService } from 'src/app/service/snakbar.service';
import { StudentService } from 'src/app/service/student.service';

@Component({
  selector: 'app-stdform',
  templateUrl: './stdform.component.html',
  styleUrls: ['./stdform.component.scss']
})
export class StdformComponent implements OnInit {

  isineditmode: boolean = false
  @ViewChild('stdform') stdform!: NgForm
  editobj !: Istd
  constructor(
    private _stdservice: StudentService,
    private _snakbar: SnakbarService
  ) { }

  ngOnInit(): void {
    this.geteditobj()
  }

  Addstd() {
    if (this.stdform.valid) {
      let obj: Istd = {
        ...this.stdform.value, id: Date.now().toString()
      }
      this._stdservice.Addstd(obj).subscribe(res => {
        this._snakbar.Opensnakbar(res.msg)
        this.stdform.reset()
      })
    }
  }

  geteditobj() {
    this._stdservice.editstdsubject$.subscribe(res => {
      this.stdform.form.patchValue(res)
      this.isineditmode = true
      this.editobj = res
    })
  }

  onUpdate() {
    if (this.stdform.valid) {
      let Updated_obj: Istd = {
        ...this.stdform.value, id: this.editobj.id
      }
      this._stdservice.UpdateStd(Updated_obj).subscribe(res => {
        this._snakbar.Opensnakbar(res.msg)
        this.stdform.reset()
        this.isineditmode = false
      })
    }
  }
}
