import { Component, OnInit } from '@angular/core';
import { Icard } from '../../model/card';
import { cardsArr } from '../../const/card';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-card-dashbord',
  templateUrl: './card-dashbord.component.html',
  styleUrls: ['./card-dashbord.component.scss']
})
export class CardDashbordComponent implements OnInit {

  getcardedit!:Icard

  cardarry!:Array<Icard>
  constructor(private _snackbar:SnackbarService) { }

  ngOnInit(): void {
    this.cardarry=cardsArr
  }

  onaddcard(card:Icard){
    this.cardarry.unshift(card)
    this._snackbar.opensnackbar(`Card Added Successfully!!!`)
  }

  onremove(cid:string){
    let getindex = this.cardarry.findIndex(t=>t.id===cid)
    this.cardarry.splice(getindex,1)
    this._snackbar.opensnackbar(`Card Removed Successfully!!!`)
  }

  onedit(card:Icard){
this.getcardedit=card
  }

  onupdate(update:Icard){
    let getindex = this.cardarry.findIndex(t=>t.id===update.id)
    this.cardarry[getindex]=update
    this._snackbar.opensnackbar(`Card Updated Successfully!!!`)

  }
}
