import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  output,
} from '@angular/core';

@Directive({
  selector: '[appVisibility05]',
  standalone: true,
})
export class Visibility05Directive implements OnInit, OnDestroy {
  appVisibility05 = output();
  oberver!: IntersectionObserver;

  constructor(private element: ElementRef) {}

  ngOnInit(): void {
    this.oberver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log(
            'this.element.nativeElement.checkVisibility(): ',
            this.element.nativeElement.checkVisibility(),
          );
          this.appVisibility05.emit();
          this.oberver.disconnect();
        }
      });
    });

    this.oberver.observe(this.element.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.oberver) {
      this.oberver.disconnect();
    }
  }
}
