import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usersKey = 'app_users';

  constructor() {
    // Initialize default admin user on first launch
    if (!localStorage.getItem(this.usersKey)) {
      const defaultUsers = [{ usuario: 'admin', contrasena: '1234', nombre: 'Administrador' }];
      localStorage.setItem(this.usersKey, JSON.stringify(defaultUsers));
    }
  }

  login(usuario: string, contrasena: string): boolean {
    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    const validUser = users.find((u: any) => u.usuario === usuario && u.contrasena === contrasena);
    
    if (validUser) {
      localStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  }

  register(nombre: string, usuario: string, contrasena: string): boolean {
    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    
    // Check if username already exists
    const exists = users.find((u: any) => u.usuario === usuario);
    if (exists) return false;

    // Add new user to storage
    users.push({ nombre, usuario, contrasena });
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return true;
  }

  logout(): void {
    localStorage.removeItem('isAuthenticated');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true';
  }
}