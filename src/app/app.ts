import { Component, signal } from '@angular/core';
import { AppHome } from "./app-home/app-home";
import { FormsModule } from '@angular/forms';
//import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [AppHome,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  //standalone :true
})
export class App {
  name ="ahmed";
  status : boolean = false;
  htmltag:string="<span>hello span</span>";
  email :string = "kosayking15@gmail.com";
  text :string = "";
  //functions
  ontyping(event:any){
    this.text = event.target.value;
  }
  copy(c:any){
    alert("you con't copy");
  }
  github:string ="";

}
