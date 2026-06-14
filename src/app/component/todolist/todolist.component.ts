import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/modals/ganeric';
import { SnakbarService } from 'src/app/service/snakbar.service';
import { TodoService } from 'src/app/service/todo.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {

  tododata! : Itodo[]
  constructor(
    private _todoservice : TodoService,
    private _snakbar : SnakbarService,
    private _matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    this.getdata()
  }
  getdata(){
    this._todoservice.gettodo().subscribe(res => {
      this.tododata = res
    })
  }

  trafun(index : number, todo : Itodo){
    return todo.todoId
  }

  onRemove(id :string){
    this._matdilog.open(GetconfirmComponent, {
      width : '450px',
      disableClose : true,
      data : `Are you sure do you want to remove this todo item whose id is ${id}`
    }).afterClosed().subscribe(res => {
      if(res){
        this._todoservice.removetodo(id).subscribe(res => {
          this._snakbar.Opensnakbar(res.msg)
        })
      }
    })
  }

  onEdit(todo :Itodo){
    this._todoservice.edittodo$.next(todo)
  }
}
