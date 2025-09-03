import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-about',
  imports: [FormsModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss', './../app.component.scss'],
})
export class AboutComponent {
  // title = 'MyProject';

  // //in the function we can create an variables
  // hello() {
  //   let x = 20;
  // }

  title: any;
  // handleIncrement() {
  //   this.count = this.count + 1;
  // }
  // handleDcrement() {
  //   this.count = this.count - 1;
  // }
  // handleReset() {
  //   this.count = 0;
  // }
  count: number = 0;
  handleCounter(val: string) {
    if (val == 'plus') {
      this.count = this.count + 1;
    } else if (val == 'minus' && this.count > 0) {
      this.count = this.count - 1;
    } else {
      this.count = 0;
    }
  }

  username = '';
  getUserName(event: Event) {
    // const name = (event.target as HTMLInputElement).value;
    // console.log(name);
    // this.username = name;
    //this.username = (event.target as HTMLInputElement).value;
  }
  setUserName() {
    this.username = 'karishma';
  }

  getUserNameWithTemplate(val: string) {
    this.username = val;
    console.log(val);
  }

  //two way bindings
  karishma = ' kari';

  //for loop contextuals
  items = ['ka', 'ri', 'sh', 'ma'];

  employees = ['karishm', 'payal', 'kajal', 'anshul'];
}
