import { HttpResponse } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-caching',
  standalone: true,
  imports: [],
  templateUrl: './caching.component.html',
  styleUrl: './caching.component.css',
})
export class CachingComponent {
  private cache = new Map<string, HttpResponse<any>>();

  put(url: string, response: HttpResponse<any>) {
    this.cache.set(url, response);
  }

  get(url: string) {
    return this.cache.get(url);
  }

  clear(url: string) {
    this.cache.delete(url);
  }

  clearAll() {
    this.cache.clear();
  }
}
