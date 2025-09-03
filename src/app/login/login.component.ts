import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss', './../app.component.scss'],
})
export class LoginComponent {
  //reactive form
  name = new FormControl('');
  password = new FormControl('');

  displayValue() {
    console.log(this.name.value, this.password.value);
  }

  //form grouping

  userProfile = new FormGroup({
    name2: new FormControl('', [Validators.required]),
    password2: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
    ]),
    email2: new FormControl('', [
      Validators.required,
      Validators.maxLength(50),
      Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
    ]),
  });

  onSubmit() {
    console.log(this.userProfile.value);
  }

  get name2() {
    return this.userProfile.get('name2');
  }
  get password2() {
    return this.userProfile.get('password2');
  }
  get email2() {
    return this.userProfile.get('email2');
  }

  setValue2() {
    this.userProfile.setValue({
      name2: 'karishma',
      password2: '1234',
      email2: 'kari@Test.com',
    });
  }

  // displayGroupValue() {
  //   console.log(this.userProfile.setValue);
  // }

  //template driven form
  userInfo: any;
  addUserInfo(val: NgForm) {
    console.log(val);
    this.userInfo = val;
  }

  //datat type in angular
  trial(a: number, b: number) {
    let x: number | string = 10;
    console.log(a + b);
  }

  users = ['a', 'b', 'c', 'd'];
  students = [
    { name: 'karishma', city: 'nagpur', work: 'developer' },
    { name: 'kajal', city: 'nagpur', work: 'developer' },
    { name: 'anshul', city: 'nagpur', work: 'developer' },
    { name: 'payal', city: 'nagpur', work: 'developer' },
  ];

  getname(name: string) {
    console.log(name);
  }

  color = 'red';

  handlecolor(val: string) {
    this.color = val;
  }
  changecolor(event: Event) {
    this.color = (event.target as HTMLInputElement).value;
  }
}
