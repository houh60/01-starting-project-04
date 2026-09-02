import {
  Directive,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';

@Directive({
  selector: '[appVisibility04]',
  standalone: true,
})
export class Visibility04Directive implements OnInit, OnDestroy {
  appVisibility04 = output();
  observer!: IntersectionObserver;

  private element = inject(ElementRef);

  ngOnInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log(
            'this.element.nativeElement.checkVisibility(): ',
            this.element.nativeElement.checkVisibility(),
          );
          this.appVisibility04.emit();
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
