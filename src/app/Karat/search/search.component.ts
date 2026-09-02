/*
1. Implement a type-ahead search component that debounces input, cancels in-flight requests, and displays errors gracefully in Angular.
*/
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  Observable,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  of,
  catchError,
} from 'rxjs';

import { CommonModule, NgFor } from '@angular/common';

type Product = {
  title: string;
  price: string;
  category: string;
};

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [NgFor, CommonModule, ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent {
  searchControl = new FormControl('');
  errorMessage = '';
  products: Product[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => {
          console.log('query: ', query);
          if (!query || query.trim() === '') {
            this.errorMessage = '';
            return of([]);
          }

          this.errorMessage = '';

          const url = `https://dummyjson.com/products/search?limit=125&q=${query}`;

          return this.http.get<any[]>(url).pipe(
            catchError((err) => {
              console.log('err: ', err);
              this.errorMessage = 'Failed to load results. Try again later.';
              return of([]);
            }),
          );
        }),
      )
      .subscribe((data: any) => {
        this.products = data.products;
      });
  }
}
