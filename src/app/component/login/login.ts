import { Component } from '@angular/core';
import { LoginWrapper } from './login-wrapper/login-wrapper';
import { LoginForm } from './login-form/login-form';

@Component({
  selector: 'app-login',
  imports: [LoginWrapper, LoginForm],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {}
