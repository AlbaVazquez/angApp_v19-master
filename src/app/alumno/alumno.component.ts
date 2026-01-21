import { Component } from '@angular/core';
import { Alumno } from './alumno';

@Component({
  selector: 'app-alumno',
  imports: [],
  templateUrl: './alumno.component.html',
  styleUrl: './alumno.component.css'
})
export class AlumnoComponent {
  public todosLosAlumnos: Alumno[] = [];
  public alumnosFiltrados: Alumno[] = [];

  constructor() {
    this.todosLosAlumnos = [
      new Alumno('Juan', 'Pérez', '123A', '2000-01-15', 'Madrid', '600', 1, ['Prog', 'Sistemas']),
      new Alumno('María', 'López', '876B', '2001-05-22', 'BCN', '600', 2, ['DWES', 'DIW']),
      new Alumno('Luis', 'García', '345C', '1999-11-30', 'Valencia', '600', 1, ['Prog', 'BBDD']),
      new Alumno('Ana', 'Martínez', '654D', '2002-03-10', 'Sevilla', '600', 1, ['EIE', 'Empresa']),
      new Alumno('Carlos', 'Sánchez', '789E', '2000-07-25', 'Bilbao', '600', 2, ['DWES', 'BBDD']),
      new Alumno('Laura', 'Fernández', '432F', '2001-09-14', 'Granada', '600', 2, ['Prog', 'Sistemas']),
    ];
    this.alumnosFiltrados = [...this.todosLosAlumnos
    ];
  }

  mostrarCurso(curso: number) {
    this.alumnosFiltrados = this.todosLosAlumnos.filter(a => a.curso === curso);
  }
}
