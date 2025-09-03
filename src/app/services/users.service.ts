import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interface/Users';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  url = 'http://localhost:3000/users';
  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  addUsers(user: User): Observable<User> {
    return this.http.post<User>(this.url, user);
  }

  deleteUser(id: string): Observable<User> {
    return this.http.delete<User>(this.url + '/' + id);
  }

  getSelectedUsers(id: string): Observable<User> {
    return this.http.get<User>(this.url + '/' + id);
  }

  updateUsers(user: User): Observable<User> {
    return this.http.put<User>(this.url + '/' + user.id, user);
  }
}
