import { Component } from '@angular/core';
import { Coche } from '../../models/coche';

@Component({
  selector: 'app-padrecoches',
  standalone: false,
  templateUrl: './padrecoches.component.html',
  styleUrl: './padrecoches.component.css',
})
export class PadrecochesComponent {
  public cochesArray: Array<Coche>;

  constructor(){
    this.cochesArray = [
      new Coche("Pontiac", "Firebird", 250, 25, false),
      new Coche("BMW", "Serie 3", 200, 50, false),
      new Coche("Ferrari", "F40", 400, 100, false)
    ]
  }
}
