import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from '../dashbord/dashboard/dashboard.component';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faCartShopping,
  faUser,
  faMagnifyingGlass,
  faHeart
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-root',
  imports: [CommonModule,RouterOutlet,DashboardComponent,FontAwesomeModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'flipkart';
    cartIcon = faCartShopping;
  userIcon = faUser;
  searchIcon = faMagnifyingGlass;
  heartIcon = faHeart;
}
