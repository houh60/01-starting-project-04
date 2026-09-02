import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService } from './auth.service';
import { DatePipe, NgIf } from '@angular/common';
import { Visibility02Directive } from '../Karat/visibility02.directive';
import { Visibility04Directive } from '../Karat/visibility04.directive';
import { Visibility05Directive } from '../Karat/visibility05.directive';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, NgIf, Visibility05Directive, DatePipe],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
})
export class AuthComponent {
  email = signal('');
  password = signal('');
  private authService = inject(AuthService);
  isVisible = false;
  today = new Date();

  toggleVisibility() {
    this.isVisible = !this.isVisible;
  }

  onSubmit() {
    this.authService.authenticate(this.email(), this.password());
  }

  onVisible() {
    console.log('It is visible!');
  }
}
