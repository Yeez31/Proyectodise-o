import { Component } from '@angular/core';

@Component({
  selector: 'app-reservaciones',
  templateUrl: './reservaciones.component.html',
  styleUrls: ['./reservaciones.component.css']
})
export class ReservacionesComponent {
  mostrarModal = false;
  reservas: any[] = [];

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  // Recibe la reserva emitida desde el modal
  agregarReserva(reserva: any) {
    this.reservas.push(reserva);
  }

  // Opcional: eliminar una reserva
  cancelarReserva(index: number) {
    if (confirm('¿Deseas cancelar esta reservación?')) {
      this.reservas.splice(index, 1);
    }
  }
}

