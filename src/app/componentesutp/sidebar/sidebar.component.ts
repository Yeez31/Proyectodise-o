import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnChanges {
  @Input() visible: boolean = false;                // viene del padre
  @Output() closeSidebarEvent = new EventEmitter<void>(); // notifica al padre si necesita cerrar

  // opcional: detectar cambios si necesitas lógica extra
  ngOnChanges(changes: SimpleChanges) {
    // puedes añadir lógica aquí si es necesario
  }

  // si quieres cerrar desde un botón dentro del sidebar (por ejemplo al hacer click en un enlace)
  close() {
    this.closeSidebarEvent.emit();
  }
  toggleSidebar() {
    this.visible = !this.visible;
  }
}
