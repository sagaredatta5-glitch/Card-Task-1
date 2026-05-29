import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icard } from '../../model/card';

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss']
})
export class CardFormComponent implements OnInit,OnChanges {

isineditmode:boolean=false
@ViewChild('cardform') cardform!:NgForm
@Input() getcardobj!:Icard

@Output() emitadd :EventEmitter<Icard> = new EventEmitter<Icard>()
@Output() emitupdate :EventEmitter<Icard> = new EventEmitter<Icard>()

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getcardobj'].currentValue){
      this.cardform.form.patchValue(this.getcardobj)
      this.isineditmode=true
    }
  }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.cardform.valid){
      let cardobj:Icard={
        ...this.cardform.value,
        id:Date.now().toString()
      }
      this.emitadd.emit(cardobj)
    }
  }

  update(){
    if(this.cardform.valid){
      let updateobj:Icard={
        ...this.cardform.value,
        id:this.getcardobj.id
      }
      this.emitupdate.emit(updateobj)
      this.cardform.reset()
      this.isineditmode=false
    }
  }

}
