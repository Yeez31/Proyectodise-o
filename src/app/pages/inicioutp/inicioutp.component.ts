import { Component } from '@angular/core';

@Component({
  selector: 'app-inicioutp',
  templateUrl: './inicioutp.component.html',
  styleUrls: ['./inicioutp.component.css']
})
export class InicioutpComponent {
  sidebarVisible: boolean = false;

  // 🔹 Mostrar u ocultar el sidebar
  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
  }

  // 🔹 Cerrar el sidebar (cuando se hace clic en una opción)
  closeSidebar() {
    this.sidebarVisible = false;
  }
}
