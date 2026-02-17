import { Routes } from '@angular/router';
import { DashboardComponent } from './features/veterinaria/dashboard.component';
import { EstadisticasComponent } from './features/veterinaria/estadisticas.component';
import { ListarClientesComponent } from './features/clientes/listar-clientes.component';
import { FormularioClienteComponent } from './features/clientes/formulario-cliente.component';
import { ListarMascotasComponent } from './features/mascotas/listar-mascotas.component';
import { FormularioMascotaComponent } from './features/mascotas/formulario-mascota.component';
import { ListarResponsablesComponent } from './features/responsables/listar-responsables.component';
import { FormularioResponsableComponent } from './features/responsables/formulario-responsable.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'estadisticas', component: EstadisticasComponent },
  { path: 'clientes', component: ListarClientesComponent },
  { path: 'clientes/nuevo', component: FormularioClienteComponent },
  { path: 'mascotas', component: ListarMascotasComponent },
  { path: 'mascotas/nueva', component: FormularioMascotaComponent },
  { path: 'responsables', component: ListarResponsablesComponent },
  { path: 'responsables/nuevo', component: FormularioResponsableComponent },
  { path: '**', redirectTo: '' }
];
