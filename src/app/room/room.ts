import { Component } from '@angular/core';
import { Service } from '../service';

@Component({
  selector: 'app-room',
  imports: [],
  templateUrl: './room.html',
  styleUrl: './room.css',
})
export class Room {
message='';
constructor(private aaa: Service){}
onAc(){
  this.message=this.aaa.turnOn();
}
offAc(){
  this.message=this.aaa.turnOff();
}


}
