import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ResponsablesService } from '../../core/services/responsables.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Responsable } from '../../core/models/responsable.model';

@Component({
  selector: 'app-formulario-responsable',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, RouterLink],
  template: `
    <h2>Nuevo Responsable</h2>
    <form [formGroup]="form" (ngSubmit)="guardar()">
      <mat-form-field class="full" appearance="outline">
        <mat-label>Nombre</mat-label>
        <input matInput formControlName="nombre" />
      </mat-form-field>
      <mat-form-field class="full" appearance="outline">
        <mat-label>Cargo</mat-label>
        <input matInput formControlName="cargo" />
      </mat-form-field>
      <mat-form-field class="full" appearance="outline">
        <mat-label>Teléfono</mat-label>
        <input matInput formControlName="telefono" />
      </mat-form-field>
      <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Guardar</button>
      <button mat-button routerLink="/responsables">Cancelar</button>
    </form>
  `,
  styles: [`.full { width: 100%; margin-bottom: 12px; }`]
})
export class FormularioResponsableComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private responsablesService: ResponsablesService,
    private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      cargo: ['', Validators.required],
      telefono: ['']
  });
  }
  guardar() {
    if (this.form.invalid) return;

    const responsable: Responsable = this.form.value as Responsable;

      this.responsablesService.crear(responsable).subscribe(() => {
      this.router.navigate(['/responsables']);
    });
  }
}
