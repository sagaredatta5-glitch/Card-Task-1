import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Icard } from '../../model/card';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss']
})
export class CardListComponent implements OnInit {

@Input() getcarddata!:Array<Icard>

@Output() emitremove : EventEmitter<string> = new EventEmitter<string>()
@Output() emitedit : EventEmitter<Icard> = new EventEmitter<Icard>()


  constructor(private _matdilog:MatDialog) { }

  ngOnInit(): void {
  }

  onremove(cardid:string){
let configm = new MatDialogConfig()
configm.width='400px',
configm.disableClose=true,
configm.data=`Are You Sure Remove Data!!`

let matdilog = this._matdilog.open(GetconfirmationComponent,configm)
matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
this.emitremove.emit(cardid)

  }
})
  }

  onedit(card:Icard){
this.emitedit.emit(card)
  }

}
