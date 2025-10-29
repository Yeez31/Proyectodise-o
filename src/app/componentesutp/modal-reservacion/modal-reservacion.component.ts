import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal-reservacion',
  templateUrl: './modal-reservacion.component.html',
  styleUrls: ['./modal-reservacion.component.css']
})
export class ModalReservacionComponent {
  @Input() visible: boolean = false;
  @Output() cerrarModal = new EventEmitter<void>();
  @Output() reservaGuardada = new EventEmitter<any>(); // 🔹 ENVÍA la reserva al componente padre

  vistaActual: 'seleccion' | 'automovil' | 'moto' | 'bicicleta' = 'seleccion';
  vehiculoSeleccionado: string = '';
  vehiculoActual: any = null;

  // 🔹 Vehículos disponibles
  vehiculos = [
    { nombre: 'automovil', icono: 'assets/carrologo.png' },
    { nombre: 'moto', icono: 'assets/motologo.png' },
    { nombre: 'bicicleta', icono: 'assets/bicicletalogo.png' },
  ];

  abrirVista(nombre: string) {
    if (nombre === 'seleccion') {
      this.vistaActual = 'seleccion';
      this.vehiculoSeleccionado = '';
      this.vehiculoActual = null;
    } else {
      this.vistaActual = nombre as 'automovil' | 'moto' | 'bicicleta';
      this.vehiculoSeleccionado = nombre;
      this.vehiculoActual = this.vehiculos.find(v => v.nombre === nombre) || null;
    }
  }

  cerrar() {
    this.cerrarModal.emit();
    this.reiniciarFormulario();
  }

  private reiniciarFormulario() {
    this.vistaActual = 'seleccion';
    this.vehiculoSeleccionado = '';
    this.vehiculoActual = null;
    this.imagenSector = null;
    this.lugares = [];
    this.lugarSeleccionado = null;
    this.reserva = { dia: '', horaLlegada: '', horaSalida: '', sector: '', placa: '' };
  }

  // -------------------------------
  // 🟢 Datos de la reservación
  // -------------------------------
  reserva = {
    dia: '',
    horaLlegada: '',
    horaSalida: '',
    sector: '',
    placa: ''
  };

  sectores = ['A', 'B', 'C', 'D'];

  // -------------------------------
  // 🟢 Control de lugares
  // -------------------------------
  lugares: { nombre: string; estado: string }[] = [];
  lugarSeleccionado: string | null = null;

  cantidadLugaresPorSector: Record<string, number> = {
    A: 6,
    B: 9,
    C: 4,
    D: 8
  };

  // -------------------------------
  // 🟢 Imagen dinámica del sector
  // -------------------------------
  imagenSector: string | null = null;

  verSector() {
    const sector = this.reserva.sector;
    if (!sector) return;

    // 🔹 Cargar imagen
    switch (sector) {
      case 'A': this.imagenSector = 'assets/sectorA.png'; break;
      case 'B': this.imagenSector = 'assets/sectorB.png'; break;
      case 'C': this.imagenSector = 'assets/sectorC.png'; break;
      case 'D': this.imagenSector = 'assets/sectorD.png'; break;
      default: this.imagenSector = null; break;
    }

    // 🔹 Generar lugares dinámicamente
    const cantidad = this.cantidadLugaresPorSector[sector] || 0;
    this.lugares = [];
    for (let i = 1; i <= cantidad; i++) {
      this.lugares.push({
        nombre: `${sector}${i}`,
        estado: 'disponible'
      });
    }

    this.lugarSeleccionado = null;
  }

  // 🔹 Selección de lugar
  seleccionarLugar(lugar: any) {
    if (lugar.estado !== 'disponible') return;
    this.lugarSeleccionado = lugar.nombre;
  }

  esSeleccionado(lugar: any): boolean {
    return this.lugarSeleccionado === lugar.nombre;
  }

  // -------------------------------
  // 🟢 Simulación de guardado
  // -------------------------------
  reservasGuardadas: any[] = [];
  mostrarModalConfirmacion: boolean = false;
  mensajeModal: string = '';

  guardarReserva() {
    // Validar campos
    if (!this.reserva.dia || !this.reserva.horaLlegada || !this.reserva.horaSalida || 
        !this.reserva.sector || !this.reserva.placa || !this.lugarSeleccionado) {
      this.mostrarModal('Por favor complete todos los campos antes de continuar.');
      return;
    }

    // Crear objeto de reserva
    const nuevaReserva = {
      vehiculo: this.vehiculoSeleccionado,
      icono: this.vehiculoActual?.icono,
      dia: this.reserva.dia,
      horaLlegada: this.reserva.horaLlegada,
      horaSalida: this.reserva.horaSalida,
      sector: this.reserva.sector,
      lugar: this.lugarSeleccionado,
      placa: this.reserva.placa
    };

    // Guardar localmente
    this.reservasGuardadas.push(nuevaReserva);

    // 🔹 Enviar al componente padre
    this.reservaGuardada.emit(nuevaReserva);

    // Mostrar modal de éxito
    this.mostrarModal('✅ Los datos de la reserva fueron guardados correctamente.');

    // Reiniciar formulario
    this.reiniciarFormulario();
  }

  private mostrarModal(mensaje: string) {
    this.mensajeModal = mensaje;
    this.mostrarModalConfirmacion = true;

    // Cerrar automáticamente después de 3 segundos
    setTimeout(() => {
      this.mostrarModalConfirmacion = false;
      this.mensajeModal = '';
    }, 3000);
  }
}
