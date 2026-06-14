import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipass } from 'src/app/modals/ganeric';
import { PassangerService } from 'src/app/service/passanger.service';
import { SnakbarService } from 'src/app/service/snakbar.service';

@Component({
  selector: 'app-passcard',
  templateUrl: './passcard.component.html',
  styleUrls: ['./passcard.component.scss']
})
export class PasscardComponent implements OnInit {

  @Input()passobj! : Ipass
  @ViewChild('fullname') fullname! : ElementRef
  isineditmode : boolean = false
  constructor(
    private passservice :PassangerService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate(){
    this.passobj.fullname = this.fullname.nativeElement.value
    this.passservice.Addpass(this.passobj).subscribe(res => {
      this.snakbar.Opensnakbar(res.msg)
      this.isineditmode = false
    })
  }

  onRemove(){
    this.passservice.removepass(this.passobj.id).subscribe(res => {
      this.snakbar.Opensnakbar(res.msg)
    })
  }
}
