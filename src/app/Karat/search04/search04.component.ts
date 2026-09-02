import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  of,
  switchMap,
} from 'rxjs';

@Component({
  selector: 'app-search04',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search04.component.html',
  styleUrl: './search04.component.css',
})
export class Search04Component implements OnInit {
  searchControl = new FormControl();
  products: any[] = [];
  errorMessage = '';

  private http = inject(HttpClient);

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => {
          if (!query || query.trim() == '') {
            this.errorMessage = 'Something is wrong. Please try again later.';
            return of([]);
          }

          return this.http
            .get(`https://dummyjson.com/products/search?limit=125&q=${query}`)
            .pipe(
              catchError((err) => {
                this.errorMessage = err;
                return of([]);
              }),
            );
        }),
      )
      .subscribe((data: any) => {
        console.log('data: ', data);
        this.products = data.products;
      });
  }
}
