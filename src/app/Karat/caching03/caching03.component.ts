/*
2. Create a reusable HTTP data-source service with caching and stale-while-revalidate behavior in angular.
*/
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Observable, of, tap, shareReplay, finalize } from 'rxjs';

interface CacheEntry<T> {
  data: T;
  timeStamp: number;
}

@Component({
  selector: 'app-caching03',
  standalone: true,
  imports: [],
  templateUrl: './caching03.component.html',
  styleUrl: './caching03.component.css',
})
export class Caching03Component {
  private cache = new Map<string, CacheEntry<any>>();
  private inFlightRequests = new Map<string, Observable<any>>();

  constructor(private http: HttpClient) {}

  get<T>(url: string, maxAgeMs: number = 60000) {
    const cached = this.cache.get(url);
    const now = Date.now();
    const isStale = !cached || now - cached.timeStamp > maxAgeMs;

    // If we have data (fresh or stale), emit it immediately
    const initalObserverble = cached ? of(cached.data as T) : null;

    // If data is missing or stale, trigger a background/fresh fetch
    if (isStale && this.inFlightRequests.has(url)) {
      const fetch$ = this.http.get(url).pipe(
        tap((data) => this.cache.set(url, { data, timeStamp: Date.now() })),
        shareReplay(1),
        finalize(() => this.inFlightRequests.delete(url)),
      );
      this.inFlightRequests.set(url, fetch$);
    }

    const networkObservable = this.inFlightRequests.get(url);

    if (initalObserverble && networkObservable) {
      // Stale-while-revalidate: return cache first, then network update
      return new Observable((observer) => {
        const sub1 = initalObserverble.subscribe(observer);
        const sub2 = networkObservable.subscribe({
          next: (val) => observer.next(val),
          error: (err) => {
            if (!cached) observer.error(err);
          },
          complete: () => observer.complete(),
        });
        return () => {
          sub1.unsubscribe();
          sub2.unsubscribe();
        };
      });
    }

    return (networkObservable || initalObserverble) as Observable<T>;
  }

  clear(url?: string) {
    if (url) {
      this.cache.delete(url);
    } else {
      this.cache.clear();
    }
  }
}
