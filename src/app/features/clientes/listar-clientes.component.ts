import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { ClientesService } from '../../core/services/clientes.service';
import { Cliente } from '../../core/models/cliente.model';

@Component({
  selector: 'app-listar-clientes',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatProgressBarModule, RouterLink],
  template: `
  <h2>Clientes</h2>
  <button mat-raised-button color="primary" routerLink="/clientes/nuevo">Nuevo</button>
  <mat-progress-bar *ngIf="cargando" mode="indeterminate"></mat-progress-bar>

  <table mat-table [dataSource]="clientes" class="mat-elevation-z8" *ngIf="!cargando">
    <ng-container matColumnDef="id">
      <th mat-header-cell *matHeaderCellDef>ID</th>
      <td mat-cell *matCellDef="let c">{{ c.id }}</td>
    </ng-container>

    <ng-container matColumnDef="nombre">
      <th mat-header-cell *matHeaderCellDef>Nombre</th>
      <td mat-cell *matCellDef="let c">{{ c.nombre }}</td>
    </ng-container>

    <ng-container matColumnDef="telefono">
      <th mat-header-cell *matHeaderCellDef>Teléfono</th>
      <td mat-cell *matCellDef="let c">{{ c.telefono }}</td>
    </ng-container>

    <ng-container matColumnDef="acciones">
      <th mat-header-cell *matHeaderCellDef>Acciones</th>
      <td mat-cell *matCellDef="let c">
        <button mat-button color="warn" (click)="eliminar(c.id!)">Eliminar</button>
      </td>
    </ng-container>

    <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
    <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
  </table>
  `,
  styles: [`table { width: 100%; margin-top: 16px; }`]
})
export class ListarClientesComponent implements OnInit {
  displayedColumns = ['id', 'nombre', 'telefono', 'acciones'];
  clientes: Cliente[] = [];
  cargando = true;

  constructor(private clientesService: ClientesService) {}

  ngOnInit(): void {
    this.clientesService.listar().subscribe({
      next: (data) => { this.clientes = data; this.cargando = false; },
      error: () => this.cargando = false
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar cliente?')) {
      this.clientesService.eliminar(id).subscribe(() => {
        this.clientes = this.clientes.filter(c => c.id !== id);
      });
    }
  }
}
