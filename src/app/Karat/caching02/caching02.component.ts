import { Component } from '@angular/core';

interface CacheItem<T> {
  data: T;
  timeStamp: number;
}

@Component({
  selector: 'app-caching02',
  standalone: true,
  imports: [],
  templateUrl: './caching02.component.html',
  styleUrl: './caching02.component.css',
})
export class Caching02Component {
  private cache = new Map<string, CacheItem<any>>();
  private pendingRequests = new Map<string, Promise<any>>();
  private maxAge: number = 60000;

  constructor() {}

  async get<T>(url: string): Promise<T> {
    const cached = this.cache.get(url);
    const now = Date.now();

    if (cached) {
      if (now - cached.timeStamp > this.maxAge) {
        this.fetchAndCache(url).catch(console.error);
      }
      return cached.data;
    }

    return this.fetchAndCache(url);
  }

  private async fetchAndCache<T>(url: string): Promise<T> {
    if (this.pendingRequests.has(url)) {
      return this.pendingRequests.get(url)!;
    }

    const fetchPromise = (async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        this.cache.set(url, { data, timeStamp: Date.now() });
        return data;
      } finally {
        this.pendingRequests.delete(url);
      }
    })();

    this.pendingRequests.set(url, fetchPromise);
    return fetchPromise;
  }
}
