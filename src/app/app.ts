import {Component} from '@angular/core';
import {ClockService} from './clock-service';
import {ClockCardComponent} from './clock-card-component/clock-card-component';

@Component({
  selector: 'app-root',
  imports: [ClockCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(public clock: ClockService) {
  }
}
