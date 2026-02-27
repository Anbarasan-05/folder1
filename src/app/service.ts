import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  
  turnOn(){
    return'AC is ONNNNNNNNN';
   }
   turnOff (){
    return 'Ac is OFFFFFFF';
   }
}
