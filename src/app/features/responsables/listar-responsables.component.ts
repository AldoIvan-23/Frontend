import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ResponsablesService } from '../../core/services/responsables.service';
import { Responsable } from '../../core/models/responsable.model';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-listar-responsables',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule],
  template: `
    <h2>Responsables</h2>
    <button mat-raised-button color="primary" routerLink="/responsables/nuevo">Nuevo Responsable</button>
    <table mat-table [dataSource]="responsables" class="mat-elevation-z8">
      <ng-container matColumnDef="nombre">
        <th mat-header-cell *matHeaderCellDef>Nombre</th>
        <td mat-cell *matCellDef="let r">{{ r.nombre }}</td>
      </ng-container>
      <ng-container matColumnDef="cargo">
        <th mat-header-cell *matHeaderCellDef>Cargo</th>
        <td mat-cell *matCellDef="let r">{{ r.cargo }}</td>
      </ng-container>
      <ng-container matColumnDef="acciones">
        <th mat-header-cell *matHeaderCellDef>Acciones</th>
        <td mat-cell *matCellDef="let r">
          <button mat-button color="warn" (click)="eliminar(r.id)">Eliminar</button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols;"></tr>
    </table>
  `
})
export class ListarResponsablesComponent implements OnInit {
  responsables: Responsable[] = [];
  cols = ['nombre', 'cargo', 'acciones'];

  constructor(private responsablesService: ResponsablesService) {}

  ngOnInit() {
    this.responsablesService.listar().subscribe(data => (this.responsables = data));
  }

  eliminar(id?: number) {
    if (!id) return;
    this.responsablesService.eliminar(id).subscribe(() => {
      this.responsables = this.responsables.filter(r => r.id !== id);
    });
  }
}
