import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';

@Directive({
  selector: '[appVisibility3]',
})
export class Visibility03Directive implements OnInit, OnDestroy {
  appVisibility3 = output();
  private observer!: IntersectionObserver;

  constructor(private element: ElementRef) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.appVisibility3.emit();
          this.observer.disconnect();
        }
      });
    });

    this.observer.observe(this.element.nativeElement);
  }
  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
