import { Component } from '@angular/core';

import { LearningResourcesComponent } from './learning-resources/learning-resources.component';
import { RouterOutlet } from '@angular/router';
import { ParentComponent } from './Client/parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [LearningResourcesComponent, RouterOutlet, ParentComponent],
})
export class AppComponent {}
