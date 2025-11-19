import { Component } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';

@Component({
  selector: 'app-formcontacto',
  imports: [FormsModule],
  templateUrl: './formcontacto.component.html',
  styleUrl: './formcontacto.component.css'
})
export class FormcontactoComponent {
  usuario = {
    nombre: 'Daniel'
  }
}
