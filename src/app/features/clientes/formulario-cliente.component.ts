import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { ClientesService } from '../../core/services/clientes.service';
import { Cliente } from '../../core/models/cliente.model';

@Component({
  selector: 'app-formulario-cliente',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterLink,
    MatLabel
  ],
  template: `
    <h2>Nuevo Cliente</h2>

    <form [formGroup]="form" (ngSubmit)="guardar()">
      <mat-form-field appearance="outline" class="full">
        <mat-label>Nombre</mat-label>
        <input matInput formControlName="nombre" required />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Teléfono</mat-label>
        <input matInput formControlName="telefono" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full">
        <mat-label>Dirección</mat-label>
        <input matInput formControlName="direccion" />
      </mat-form-field>

      <div class="actions">
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
          Guardar
        </button>
        <button mat-button routerLink="/clientes">Cancelar</button>
      </div>
    </form>
  `,
  styles: [
    `
      .full {
        width: 100%;
        display: block;
        margin-bottom: 12px;
      }
      .actions {
        margin-top: 16px;
      }
    `
  ]
})
export class FormularioClienteComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private clientesService: ClientesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ inicialización segura de fb
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: [''],
      telefono: [''],
      direccion: ['']
    });
  }

  guardar() {
  if (this.form.invalid) return;

  const cliente: Cliente = this.form.value as Cliente;

  this.clientesService.crear(cliente).subscribe(() => {
    this.router.navigate(['/clientes']);
  });
}

}
