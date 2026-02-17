
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MascotasService } from '../../core/services/mascotas.service';
import { Mascota } from '../../core/models/mascota.model';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-listar-mascotas',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule],
  template: `
    <h2>Listado de Mascotas</h2>
    <button mat-raised-button color="primary" routerLink="/mascotas/nueva">Nueva Mascota</button>
    <table mat-table [dataSource]="mascotas" class="mat-elevation-z2">
      <ng-container matColumnDef="nombre">
        <th mat-header-cell *matHeaderCellDef> Nombre </th>
        <td mat-cell *matCellDef="let m">{{ m.nombre }}</td>
      </ng-container>
      <ng-container matColumnDef="especie">
        <th mat-header-cell *matHeaderCellDef> Especie </th>
        <td mat-cell *matCellDef="let m">{{ m.especie }}</td>
      </ng-container>
      <ng-container matColumnDef="acciones">
        <th mat-header-cell *matHeaderCellDef> Acciones </th>
        <td mat-cell *matCellDef="let m">
          <button mat-button color="warn" (click)="eliminar(m.id)">Eliminar</button>
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols"></tr>
    </table>
  `
})
export class ListarMascotasComponent implements OnInit {
  mascotas: Mascota[] = [];
  cols = ['nombre', 'especie', 'acciones'];

  constructor(private mascotasService: MascotasService) {}

  ngOnInit() {
    this.mascotasService.listar().subscribe(data => (this.mascotas = data));
  }

  eliminar(id?: number) {
    if (!id) return;
    this.mascotasService.eliminar(id).subscribe(() => {
      this.mascotas = this.mascotas.filter(m => m.id !== id);
    });
  }
}
