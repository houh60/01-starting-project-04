import { Component, computed, model, output, signal } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css',
})
export class ParentComponent {
  parentMessage = signal('Hello from Parent!');
  uppercase = false;

  parentNum = signal<number>(1);

  updateMessage() {
    this.parentMessage.set('The text has been updated!');
  }

  ToggleCase() {
    this.uppercase = !this.uppercase;
    this.uppercase
      ? this.parentMessage.update((value) => value.toUpperCase())
      : this.parentMessage.update((value) => value.toLowerCase());
  }

  caseChanged(event: string) {
    console.log('event: ', event);
  }
}
