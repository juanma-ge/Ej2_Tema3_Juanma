import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Observable } from 'rxjs';
import { Cliente } from '../../models/cliente.model'; 
import { ClienteDataService } from '../../services/cliente-data'; 

@Component({
  selector: 'app-datos-cliente',
  templateUrl: './datos-cliente.page.html',
  styleUrls: ['./datos-cliente.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DatosClientePage implements OnInit {

  public cliente$: Observable<Cliente | null>;

  constructor(private dataService: ClienteDataService) {
    this.cliente$ = this.dataService.currentCliente;
  }

  ngOnInit() {
  }
}
