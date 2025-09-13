import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroFormComponent } from './hero-form/hero-form.component';
import { LoginFormComponent } from './login-form/login-form.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeroFormComponent,LoginFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'TemplateDrivenForms';
}
