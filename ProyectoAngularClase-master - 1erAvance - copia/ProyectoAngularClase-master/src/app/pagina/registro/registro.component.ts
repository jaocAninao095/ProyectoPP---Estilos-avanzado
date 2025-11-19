import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

 registerData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  onRegister() {
    if (this.registerData.password !== this.registerData.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    console.log('Datos de registro:', this.registerData);
    // Aquí iría la lógica de registro real (servicio HTTP, validaciones, etc.)
  }
}
