import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-iniciosesion',
  imports: [RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './iniciosesion.component.html',
  styleUrl: './iniciosesion.component.css'
})
export class IniciosesionComponent {

loginData = {
    email: '',
    password: ''
  };

  onLogin() {
    console.log('Datos de inicio de sesión:', this.loginData);
    // Aquí iría la lógica de autenticación real
  }
  
}
