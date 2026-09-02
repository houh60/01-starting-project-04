import { Component, effect, input, model, output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  childMessage = input('Default greeting');

  whichCase = output<string>();

  num = model<number>(0);

  constructor() {
    effect(() => {
      const uppercase = this.childMessage().toUpperCase();
      if (this.childMessage() == uppercase) {
        this.whichCase.emit('uppercase');
      } else {
        this.whichCase.emit('lowercase');
      }
    });
  }

  changeNum() {
    this.num.set(5);
  }
}
