import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TododashComponent } from './component/tododash/tododash.component';
import { TodoformComponent } from './component/todoform/todoform.component';
import { TodolistComponent } from './component/todolist/todolist.component';
import { GetconfirmComponent } from './component/getconfirm/getconfirm.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon'; 
import { FormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { StddashComponent } from './component/stddash/stddash.component';
import { StdformComponent } from './component/stdform/stdform.component';
import { StdlistComponent } from './component/stdlist/stdlist.component';
import { PrddashComponent } from './component/prddash/prddash.component';
import { PrdformComponent } from './component/prdform/prdform.component';
import { PrdlistComponent } from './component/prdlist/prdlist.component';
import { PasscountComponent } from './component/passcount/passcount.component';
import { PassdashComponent } from './component/passdash/passdash.component';
import { PasscardComponent } from './component/passcard/passcard.component';

@NgModule({
  declarations: [
    AppComponent,
    TododashComponent,
    TodoformComponent,
    TodolistComponent,
    GetconfirmComponent,
    StddashComponent,
    StdformComponent,
    StdlistComponent,
    PrddashComponent,
    PrdformComponent,
    PrdlistComponent,
    PasscountComponent,
    PassdashComponent,
    PasscardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
