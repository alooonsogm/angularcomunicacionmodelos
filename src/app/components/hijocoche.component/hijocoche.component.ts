import { Component, Input } from '@angular/core';
import { Coche } from '../../models/coche';

@Component({
  selector: 'app-hijocoche',
  standalone: false,
  templateUrl: './hijocoche.component.html',
  styleUrl: './hijocoche.component.css',
})
export class HijococheComponent {
  @Input() car!: Coche;
  public mensaje: string;

  constructor(){
    this.mensaje = "";
  }

  comprobarEstado(): boolean {
    if(this.car.estado == false){
      this.mensaje = "El coche esta apagado";
      this.car.velocidad = 0;
      return false;
    } else {
      this.mensaje = "Arrancado!!";
      return true;
    }
  }

  encenderCoche(): void {
    this.car.estado = !this.car.estado;
    this.comprobarEstado();
  }

  acelerarCoche(): void {
    if(this.comprobarEstado() == false){
      alert("¿Donde vas? Que estoy apagado!!");
    } else {
      this.car.velocidad += this.car.aceleracion
    }
  }
}
