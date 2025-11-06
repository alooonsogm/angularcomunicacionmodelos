import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hijodeporte',
  standalone: false,
  templateUrl: './hijodeporte.component.html',
  styleUrl: './hijodeporte.component.css',
})
export class HijodeporteComponent {
  @Input() sport!: string;
  @Output() seleccionarFavoritoPadre: EventEmitter<any> = new EventEmitter();
  
  //Necesitamos un metodo para que cada hijo realice click, y a su vez llamamos al padre
  seleccionarFavoritoHijo(): void {
    //Dentro de emit enviaremos los parametros que necesitemos
    this.seleccionarFavoritoPadre.emit(this.sport);
  }
}
