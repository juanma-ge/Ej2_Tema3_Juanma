import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para standalone

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrls: ['./calculadora.component.scss'],
  standalone: true,
  imports: [CommonModule] 
})
export class CalculadoraComponent implements OnInit {

  @Output() resultados = new EventEmitter<{
    suma: number;
    resta: number;
    multi: number;
    div: number | string;
  }>();


  @Input() set numeros(data: { val1: number; val2: number }) {
    if (data) {
      this.realizarCalculos(data.val1, data.val2);
    }
  }

  constructor() { }

  ngOnInit() {}

  private realizarCalculos(val1: number, val2: number) {
    const suma = val1 + val2;
    const resta = val1 - val2;
    const multi = val1 * val2;
    
    const div = val2 !== 0 ? (val1 / val2) : 'División por cero';

    this.resultados.emit({ suma, resta, multi, div });
  }
}
