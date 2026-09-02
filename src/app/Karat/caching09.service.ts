import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, Observable, of, shareReplay, tap } from 'rxjs';

interface CacheEntry<T> {
  data: T;
  timeStamp: number;
}

@Injectable({
  providedIn: 'root',
})
export class Caching09Service {
  cache = new Map<string, CacheEntry<any>>();
  inFlightRequests = new Map<string, Observable<any>>();

  private http = inject(HttpClient);

  constructor() {}

  get<T>(url: string, maxAgeMs: number = 60000) {
    const cached = this.cache.get(url);
    const now = Date.now();
    const isStale = !cached || now - cached.timeStamp > maxAgeMs;

    const initalObserverble = cached ? of(cached.data) : null;

    if (isStale && this.inFlightRequests.has(url)) {
      const fetch$ = this.http.get(url).pipe(
        tap((data) => this.cache.set(url, { data, timeStamp: Date.now() })),
        shareReplay(),
        finalize(() => this.inFlightRequests.delete(url)),
      );
      this.inFlightRequests.set(url, fetch$);
    }

    const networkObservable = this.inFlightRequests.get(url);

    if (initalObserverble && networkObservable) {
      return new Observable((observer) => {
        const sub1 = initalObserverble.subscribe(observer);
        const sub2 = networkObservable.subscribe({
          next: (val) => observer.next(val),
          error: (err) => {
            if (!cached) {
              observer.error(err);
            }
          },
          complete: () => observer.complete(),
        });
        return () => {
          sub1.unsubscribe();
          sub2.unsubscribe();
        };
      });
    }

    return initalObserverble || networkObservable;
  }

  clear(url?: string) {
    if (url) {
      this.cache.delete(url);
    } else {
      this.cache.clear();
    }
  }
}
