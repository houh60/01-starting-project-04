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
  selector: 'app-search05',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search05.component.html',
  styleUrl: './search05.component.css',
})
export class Search05Component implements OnInit {
  searchControl = new FormControl();
  products: any[] = [];
  errorMesage = '';

  private http = inject(HttpClient);

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((query) => {
          if (!query || query.trim() == '') {
            return of([]);
          }

          return this.http
            .get(`https://dummyjson.com/products/search?limit=125&q=${query}`)
            .pipe(
              catchError((err) => {
                console.log('err: ', err);
                this.errorMesage = 'Someting is wrong. Please try again later.';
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
