import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { finalize, Observable, of, shareReplay, tap } from 'rxjs';

interface CacheEntry<T> {
  data: T;
  timeStamp: number;
}

@Component({
  selector: 'app-caching04',
  standalone: true,
  imports: [],
  templateUrl: './caching04.component.html',
  styleUrl: './caching04.component.css',
})
export class Caching04Component {
  private cache = new Map<string, CacheEntry<any>>();
  private inFlightRequests = new Map<string, Observable<any>>();

  private http = inject(HttpClient);

  get<T>(url: string, maxAgeMs: number = 60000) {
    const cached = this.cache.get(url);
    const now = Date.now();
    const isStale = !cached || now - cached?.timeStamp > maxAgeMs;

    const initalObserverble = cached ? of(cached.data as T) : null;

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

    return (initalObserverble || networkObservable) as Observable<T>;
  }

  clear(url?: string) {
    if (url) {
      this.cache.delete(url);
    } else {
      this.cache.clear();
    }
  }
}
