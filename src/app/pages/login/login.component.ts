import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html'
})
export class LoginComponent {
  isLoginMode = true;

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  onLogin(usuario: string, contrasena: string) {
    if (this.authService.login(usuario, contrasena)) {
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid username or password.');
    }
  }

  onRegister(nombre: string, usuario: string, contrasena: string, confirmar: string) {
    if (!nombre || !usuario || !contrasena) {
      alert('Please fill in all fields.');
      return;
    }
    if (contrasena !== confirmar) {
      alert('Passwords do not match.');
      return;
    }

    const exito = this.authService.register(nombre, usuario, contrasena);
    if (exito) {
      alert('User created successfully! You can now log in.');
      this.isLoginMode = true;
    } else {
      alert('Error: This username is already in use.');
    }
  }
}