import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';

@Directive({
  selector: '[visibility02]',
  standalone: true,
})
export class Visibility02Directive implements OnInit, OnDestroy {
  visibility02 = output();
  observer!: IntersectionObserver;

  constructor(private element: ElementRef) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log(
            'this.element: ',
            this.element.nativeElement.checkVisibility(),
          );
          this.visibility02.emit();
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
