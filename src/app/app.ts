import { Component } from '@angular/core';
import { NavbarComponent } from './navbar';
import { HomeComponent } from './home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HomeComponent],
  template: `<app-navbar /><app-home />`,
})
export class App {}
