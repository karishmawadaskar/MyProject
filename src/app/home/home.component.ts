import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { UsersService } from '../services/users.service';
import { NgFor, NgIf } from '@angular/common';
import { User } from '../interface/Users';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  users: User[] = [];
  selecteUser: User | undefined;
  constructor(private usersServices: UsersService) {}

  ngOnInit() {
    this.usersServices.getUsers().subscribe((data: User[]) => {
      console.log(data);
      this.users = data;
    });
  }

  addUser(user: User) {
    if (!this.selecteUser) {
      console.log(user);
      this.usersServices.addUsers(user).subscribe((data: User) => {
        console.log(data);

        //refresh data in page
        this.ngOnInit();
      });
    } else {
      const userData = { ...user, id: this.selecteUser.id };
      this.usersServices.updateUsers(userData).subscribe((data) => {
        this.ngOnInit();
      });
    }
  }

  deleteUser(id: string) {
    this.usersServices.deleteUser(id).subscribe((data: User) => {
      console.log(data);

      //refresh data in page
      this.ngOnInit();
    });
  }

  selectedUser(id: string) {
    this.usersServices.getSelectedUsers(id).subscribe((data: User) => {
      console.log(data);
      this.selecteUser = data;
      //refresh data in page
      this.ngOnInit();
    });
  }
}
