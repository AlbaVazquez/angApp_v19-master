import { Routes } from '@angular/router';
import { AlumnoComponent } from './alumno/alumno.component';
import { EmpleadoComponent } from './empleado/empleado.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {path: 'alumno', component: AlumnoComponent},
    {path: 'empleado', component: EmpleadoComponent},
    {path: 'home', component: HomeComponent},
    {path:'', redirectTo: '/home', pathMatch: 'full'},
    {path: '**', redirectTo: '/home' }
];
