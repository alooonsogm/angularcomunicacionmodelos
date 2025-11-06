import { Component } from '@angular/core';

@Component({
  selector: 'app-padredeportes',
  standalone: false,
  templateUrl: './padredeportes.component.html',
  styleUrl: './padredeportes.component.css',
})
export class PadredeportesComponent {
  public deportes: Array<string>;
  public mensaje: string;

  constructor(){
    this.deportes = ["Futbol", "Baloncesto", "Beisbol", "Padel", "Tenis"];
    this.mensaje = "";
  }

  //Necesitamos un metodo que recibirá event, que va a ser culaquier tipado (any)
  seleccionarFavoritoPadre(event: any): void {
    console.log("Comunicando al padre" + event);
    this.mensaje = "Deporte favorito: " + event;
  }
}
