import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MascotasService } from '../../core/services/mascotas.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Mascota } from '../../core/models/mascota.model';

@Component({
  selector: 'app-formulario-mascota',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, RouterLink],
  template: `
    <h2>Nueva Mascota</h2>
    <form [formGroup]="form" (ngSubmit)="guardar()">
      <mat-form-field class="full" appearance="outline">
        <mat-label>Nombre</mat-label>
        <input matInput formControlName="nombre" />
      </mat-form-field>
      <mat-form-field class="full" appearance="outline">
        <mat-label>Especie</mat-label>
        <input matInput formControlName="especie" />
      </mat-form-field>
      <mat-form-field class="full" appearance="outline">
        <mat-label>Raza</mat-label>
        <input matInput formControlName="raza" />
      </mat-form-field>
      <mat-form-field class="full" appearance="outline">
        <mat-label>Edad</mat-label>
        <input matInput type="number" formControlName="edad" />
      </mat-form-field>
      <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Guardar</button>
      <button mat-button routerLink="/mascotas">Cancelar</button>
    </form>
  `,
  styles: [`.full { width: 100%; margin-bottom: 12px; }`]
})
export class FormularioMascotaComponent implements OnInit {
   form!: FormGroup;

   constructor(
    private fb: FormBuilder,
    private mascotasService: MascotasService,
    private router: Router) {}

    ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      especie: ['', Validators.required],
      raza: [''],
      edad: [0]
    });
  }
  guardar() {
  if (this.form.invalid) return;

  const mascota: Mascota = this.form.value as Mascota;

    this.mascotasService.crear(mascota).subscribe(() => {
    this.router.navigate(['/mascotas']);
  });
}
}
