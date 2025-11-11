import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="login-container">
      <h1>Iniciar Sesión</h1>
      <p>Pantalla de Login del Sistema de Biblioteca</p>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100vh;
      color: #2e7d32;
      font-family: Arial, sans-serif;
    }
  `]
})
export class LoginComponent {}
