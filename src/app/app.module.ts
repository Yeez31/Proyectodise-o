import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginutpComponent } from './pages/loginutp/loginutp.component';
import { InicioutpComponent } from './pages/inicioutp/inicioutp.component';
import { SidebarComponent } from './componentesutp/sidebar/sidebar.component';
import { HeaderComponent } from './componentesutp/header/header.component';
import { DashboardComponent } from './componentesutp/dashboard/dashboard.component';
import { EstacionamientoComponent } from './componentesutp/estacionamiento/estacionamiento.component';
import { ReservacionesComponent } from './componentesutp/reservaciones/reservaciones.component';
import { ModalReservacionComponent } from './componentesutp/modal-reservacion/modal-reservacion.component';
import { UtpadminComponent } from './pages/utpadmin/utpadmin.component';
import { DashboardadminComponent } from './componentesutpadmin/dashboardadmin/dashboardadmin.component';
import { HeaderadminComponent } from './componentesutpadmin/headeradmin/headeradmin.component';
import { SidebaradminComponent } from './componentesutpadmin/sidebaradmin/sidebaradmin.component';
import { InicioadminComponent } from './componentesutpadmin/inicioadmin/inicioadmin.component';
import { EstacionamientoadminComponent } from './componentesutpadmin/estacionamientoadmin/estacionamientoadmin.component';
import { ReservasadminComponent } from './componentesutpadmin/reservasadmin/reservasadmin.component';
import { AlertasadminComponent } from './componentesutpadmin/alertasadmin/alertasadmin.component';
import { ReportesadminComponent } from './componentesutpadmin/reportesadmin/reportesadmin.component';


@NgModule({
  declarations: [
    AppComponent,
    LoginutpComponent,
    InicioutpComponent,
    SidebarComponent,
    HeaderComponent,
    DashboardComponent,
    EstacionamientoComponent,
    ReservacionesComponent,
    ModalReservacionComponent,
    UtpadminComponent,
    DashboardadminComponent,
    HeaderadminComponent,
    SidebaradminComponent,
    InicioadminComponent,
    EstacionamientoadminComponent,
    ReservasadminComponent,
    AlertasadminComponent,
    ReportesadminComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
