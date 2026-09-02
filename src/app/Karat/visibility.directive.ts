/*
4. Write a custom directive that observes element visibility (intersectionobserver) and emits when first visible.
*/
import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';

@Directive({
  selector: '[appVisibility]',
  standalone: true,
})
export class VisibilityDirective implements OnInit, OnDestroy {
  appVisibility = output();
  private observer!: IntersectionObserver;

  constructor(private element: ElementRef) {}

  ngOnInit(): void {
    console.log('this.element: ', this.element.nativeElement.checkVisibility());
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log(
            'this.element: ',
            this.element.nativeElement.checkVisibility(),
          );
          this.appVisibility.emit();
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
