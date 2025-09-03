import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  productList() {
    const url = 'https://dummyjson.com/products';
    return this.http.get(url);
  }
}
