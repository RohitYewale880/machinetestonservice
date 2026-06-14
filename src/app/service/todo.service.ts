import { Injectable } from '@angular/core';
import { Ires, Itodo } from '../modals/ganeric';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  todoarr : Itodo[] = [
    {
      todoId : '1',
      todoItem : 'JS'
    },
    {
      todoId : '2',
      todoItem : 'Angular'
    },
    {
      todoId : '3',
      todoItem : 'Rxjs'
    }
  ]
  edittodo$ : Subject<Itodo> = new Subject<Itodo>()
  constructor() { }

  gettodo() : Observable<Itodo[]>{
    return of(this.todoarr)
  }

  addtodo(todo : Itodo) : Observable<Ires<Itodo>>{
    this.todoarr.push(todo)

    return of({
      msg : `The todo Item with id ${todo.todoId} is Added successfully...`,
      data : todo
    })
  }

  removetodo(id : string): Observable<Ires<Itodo>>{
    let getindex = this.todoarr.findIndex(ele => ele.todoId === id)
    let todo = this.todoarr.splice(getindex, 1)

    return of({
      msg : `The todo Item with id ${todo[0].todoId} is removed successfully...`,
      data : todo[0]
    })
  }

  updatetodo(todo : Itodo) : Observable<Ires<Itodo>>{
    let getindex = this.todoarr.findIndex(ele => ele.todoId === todo.todoId)
    this.todoarr[getindex] = todo

    return of({
      msg : `The todo Item with id ${todo.todoId} is updated successfully...`,
      data : todo
    })
  }
}
