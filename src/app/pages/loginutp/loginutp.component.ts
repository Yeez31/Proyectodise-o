import { Component } from '@angular/core';
import { Router } from '@angular/router'; // 👈 Importa Router

@Component({
  selector: 'app-loginutp',
  templateUrl: './loginutp.component.html',
  styleUrls: ['./loginutp.component.css']
})
export class LoginutpComponent {
  usuario: string = '';
  contrasena: string = '';

  // 👇 Inyecta Router en el constructor
  constructor(private router: Router) {}

  iniciarSesion() {
    if (this.usuario === 'admin' && this.contrasena === '1234') {
      alert('✅ Inicio de sesión exitoso');
      this.router.navigate(['/inicioutp']); // 👈 Redirige al componente Inicioutp
    } else {
      alert('❌ Usuario o contraseña incorrectos');
    }
  }
}