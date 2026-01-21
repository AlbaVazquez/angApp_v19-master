import { Component } from '@angular/core';
import { Empleado } from './empleado';

@Component({
  selector: 'app-empleado',
  imports: [],
  templateUrl: './empleado.component.html',
  styleUrl: './empleado.component.css',
})
export class EmpleadoComponent {
  title: string = 'Hola empleado';
  public empleado: Empleado;
  public empleados: Array<Empleado> = [];
  public trabajadorExterno: boolean;

  constructor() { 
    this.empleado = new Empleado('Juan', 30, 'Desarrollo', false);
    this.empleados.push(this.empleado);
    this.trabajadorExterno = true;
    this.empleados.push(new Empleado('Ana', 25, 'Diseño', true));
    this.empleados.push(new Empleado('Luis', 28, 'Marketing', false));
  }
}


