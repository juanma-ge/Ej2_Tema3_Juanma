import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cliente } from '../models/cliente.model'; // Importamos el modelo

@Injectable({
  providedIn: 'root'
})
export class ClienteDataService {

  private clienteSource = new BehaviorSubject<Cliente | null>(null);

  currentCliente = this.clienteSource.asObservable();

  constructor() { }

  setCliente(cliente: Cliente) {
    this.clienteSource.next(cliente);
  }
}
