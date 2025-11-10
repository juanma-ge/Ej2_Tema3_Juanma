import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { ClienteDataService } from '../../services/cliente-data';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente',
  templateUrl: './cliente.page.html',
  styleUrls: ['./cliente.page.scss'],
  standalone: true,

  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule] 
})
export class ClientePage implements OnInit {

  public clienteForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private dataService: ClienteDataService
  ) {
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]], // Validación de email
      nacionalidad: ['', Validators.required]
    });
  }

  ngOnInit() { }

  guardar() {
    if (this.clienteForm.valid) {
      const cliente: Cliente = this.clienteForm.value;
      this.dataService.setCliente(cliente);
      this.router.navigate(['/datos-cliente']);
    } else {
      console.log('Formulario inválido');

      this.clienteForm.markAllAsTouched();
    }
  }
}
