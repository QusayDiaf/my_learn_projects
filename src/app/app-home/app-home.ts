import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule, NgClass,CommonModule],
  templateUrl: './app-home.html',
  styleUrl: './app-home.css',
//  standalone:true
})
export class AppHome {
  alert(){
    alert("!!!!");
  }
  // two way data binding
  serchinput:string = "";
  //ng class
  isActive :boolean =  true;
  trueeonly = true;
  // ******* //
  isloggedin = true;
  status :string = "online";
}
