import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginutpComponent } from './pages/loginutp/loginutp.component';
import { InicioutpComponent } from './pages/inicioutp/inicioutp.component';
import { EstacionamientoComponent } from './componentesutp/estacionamiento/estacionamiento.component';
import { ReservacionesComponent } from './componentesutp/reservaciones/reservaciones.component';
import { UtpadminComponent } from './pages/utpadmin/utpadmin.component';
import { DashboardadminComponent } from './componentesutpadmin/dashboardadmin/dashboardadmin.component';
import { EstacionamientoadminComponent } from './componentesutpadmin/estacionamientoadmin/estacionamientoadmin.component';
import { ReservasadminComponent } from './componentesutpadmin/reservasadmin/reservasadmin.component';
import { ReportesadminComponent } from './componentesutpadmin/reportesadmin/reportesadmin.component';
import { AlertasadminComponent } from './componentesutpadmin/alertasadmin/alertasadmin.component';


const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginutpComponent },

  {
    path: 'inicioutp',
    component: InicioutpComponent,
    children: [
      { path: 'estacionamiento', component: EstacionamientoComponent },
      { path: 'reservaciones', component: ReservacionesComponent },
      { path: '', redirectTo: 'estacionamiento', pathMatch: 'full' }
    ]
  },

  {
    path: 'utpadmin',
    component: UtpadminComponent,
    children: [
      { path: 'inicioadmin', component: DashboardadminComponent },
      { path: 'estacionamientoadmin', component: EstacionamientoadminComponent },
      { path: 'reservasadmin', component: ReservasadminComponent },
      { path: 'reportesadmin', component: ReportesadminComponent },
      { path: 'alertasadmin', component: AlertasadminComponent },
      { path: '', redirectTo: 'inicioadmin', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
