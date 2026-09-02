import { Component, signal } from '@angular/core';

import { form } from '@angular/forms/signal';

interface ProfileData {
  username: string;
  email: string;
}

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css',
})
export class FormComponent {
  //1. Create the source-of-truth model signal
  profileModel = signal<ProfileData>({
    username: '',
    email: '',
  });

  //2. Generate the FieldTree with schema validations
  profileForm = form(this.profileModel, () => {});
}
