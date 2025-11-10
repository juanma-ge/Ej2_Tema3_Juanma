import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. AÑADIR ESTE IMPORT
import { CalculadoraComponent } from '../components/calculadora/calculadora.component'; // 2. AÑADIR ESTE IMPORT
import { Component } from '@angular/core';
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [

    CommonModule,
    FormsModule 
    ,
    IonicModule,
    CalculadoraComponent
], 
})
export class HomePage {
  

  public numero1: number | undefined;
  public numero2: number | undefined;

  public datosParaCalculadora: { val1: number; val2: number } = { val1: 0, val2: 0 };

  public resultadosCalculo: any | undefined;

  constructor() {} 

  onCalcular() {
    if (this.numero1 !== undefined && this.numero2 !== undefined) {

      this.datosParaCalculadora = { val1: this.numero1, val2: this.numero2 };
    }
  }

  onResultadosRecibidos(resultados: any) {
    this.resultadosCalculo = resultados;
  }
}
