import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/modals/ganeric';
import { SnakbarService } from 'src/app/service/snakbar.service';
import { TodoService } from 'src/app/service/todo.service';

@Component({
  selector: 'app-todoform',
  templateUrl: './todoform.component.html',
  styleUrls: ['./todoform.component.scss']
})
export class TodoformComponent implements OnInit {

  isineditmode : boolean= false
  @ViewChild('todoform') todoform! : NgForm
  editobj! : Itodo
  constructor(
    private _todoservice : TodoService,
    private _snabar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.geteditobj()
  }

  todoAdd(){
    if(this.todoform.valid){
      let obj : Itodo ={
        todoId : Date.now().toString(),
        ...this.todoform.value
      }
      this._todoservice.addtodo(obj)
        .subscribe(res => {
          this._snabar.Opensnakbar(res.msg)
          this.todoform.reset()
        })
    }
  }

  geteditobj(){
    this._todoservice.edittodo$.subscribe(res=> {
      this.todoform.form.patchValue(res)
      this.isineditmode = true
      this.editobj = res
    })
  }

  onUpdate(){
     if(this.todoform.valid){
      let updated_obj : Itodo ={
        todoId : this.editobj.todoId,
        ...this.todoform.value
      }
      this._todoservice.updatetodo(updated_obj)
        .subscribe(res => {
          this._snabar.Opensnakbar(res.msg)
          this.todoform.reset()
          this.isineditmode = false
        })
    }
  }
}
