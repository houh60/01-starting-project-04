import { CommonModule, NgFor } from '@angular/common';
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
  selector: 'app-search02',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgFor],
  templateUrl: './search02.component.html',
  styleUrl: './search02.component.css',
})
export class Search02Component implements OnInit {
  searchControl = new FormControl('');
  errorMessage = '';
  results: any[] = [];

  http = inject(HttpClient);

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => {
          if (!query || query.trim() == '') {
            return of([]);
          }

          const url = `https://dummyjson.com/products/search?limit=125&q=${query}`;

          return this.http.get<any>(url).pipe(
            catchError((err) => {
              console.log('err: ', err);
              this.errorMessage = 'Something is wrong. Please try again later.';
              return of([]);
            }),
          );
        }),
      )
      .subscribe((data) => {
        console.log('data: ', data);
        this.results = data.products;
      });
  }
}
