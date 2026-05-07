import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('registration form');

  displayname='';
  displayadd='';
  displaycontact='';
  displaymail='';
  displaypassword='';

  getValue(name:string,address:string,contact:string,email:string,pass:string)
  {
    this.displayname=name;
    this.displayadd=address;
    this.displaycontact=contact;
    this.displaymail=email;
    this.displaypassword=pass;
  }
}
