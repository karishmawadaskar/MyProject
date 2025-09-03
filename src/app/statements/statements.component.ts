import { Component } from '@angular/core';

@Component({
  selector: 'app-statements',
  imports: [],
  templateUrl: './statements.component.html',
  styleUrls: ['./statements.component.scss', './../app.component.scss'],
})
export class StatementsComponent {
  display = true;
  displayOneDiv = true;

  show() {
    this.display = true;
  }
  hide() {
    this.display = false;
  }
  toggle() {
    this.display = !this.display;
  }

  toggleBox() {
    this.display = !this.display;
  }

  toggledivs() {
    this.displayOneDiv = !this.displayOneDiv;
  }
}
