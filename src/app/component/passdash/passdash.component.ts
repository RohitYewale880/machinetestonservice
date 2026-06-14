import { Component, OnInit } from '@angular/core';
import { Ipass } from 'src/app/modals/ganeric';
import { PassangerService } from 'src/app/service/passanger.service';

@Component({
  selector: 'app-passdash',
  templateUrl: './passdash.component.html',
  styleUrls: ['./passdash.component.scss']
})
export class PassdashComponent implements OnInit {

  checkedincount! : number
  passArr !: Array<Ipass>
  constructor(
    private _passservice : PassangerService
  ) { }

  ngOnInit(): void {
    this._passservice.getdata().subscribe(res => {
      this.passArr = res
    })
  }

  get checkedpass() {
    return (this.passArr.filter(ele => ele.ckeckedIn).length)
  }

  trafun(index :number, pass : Ipass){
    return pass.id
  }
}
