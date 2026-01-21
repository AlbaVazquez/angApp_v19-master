import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmpleadoComponent } from './empleado/empleado.component';
import { AlumnoComponent } from './alumno/alumno.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmpleadoComponent, AlumnoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angApp_v19';
}
