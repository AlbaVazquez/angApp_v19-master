import { Routes } from '@angular/router';
import { AlumnoComponent } from './alumno/alumno.component';
import { EmpleadoComponent } from './empleado/empleado.component';

export const routes: Routes = [
    {path: 'alumno', component: AlumnoComponent},
    {path: 'empleado', component: EmpleadoComponent},
    {path:'', redirectTo: '/alumno', pathMatch: 'full'},
    {path: '**', redirectTo: '/alumno' }
];
