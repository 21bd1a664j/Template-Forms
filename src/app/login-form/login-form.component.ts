import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms'
import { UserLogin } from '../user-login';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent {
  loginForm:any;
  submitted=false;
  hint=false;
  user?:UserLogin;
  constructor(public formsBuilder:FormBuilder){}
  ngOnInit(){
    this.loginForm=this.formsBuilder.group({
      userName: ['',[Validators.required,Validators.minLength(10)]],
      password: ['',[Validators.required,Validators.minLength(8)]]
    })
  }
  onSubmit(){
    this.submitted=true;
    this.user={
      userName :this.loginForm.controls.userName.value,
      password :this.loginForm.controls.password.value
    }
    console.log(this.user);
  }
  getHint(){
    this.hint=true;
  }
}
