import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ClientesService } from '../../core/services/clientes.service';
import { MascotasService } from '../../core/services/mascotas.service';
import { ResponsablesService } from '../../core/services/responsables.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule],
  template: `
    <h1>Veterinaria Dashboard</h1>

    <div class="cards">
      <mat-card class="card">
        <mat-card-title>Clientes</mat-card-title>
        <mat-card-content>
          <h2>{{ totalClientes }}</h2>
          <p>Total registrados</p>
        </mat-card-content>
        <button mat-raised-button color="primary" routerLink="/clientes">Ver Clientes</button>
      </mat-card>

      <mat-card class="card">
        <mat-card-title>Mascotas</mat-card-title>
        <mat-card-content>
          <h2>{{ totalMascotas }}</h2>
          <p>Total registradas</p>
        </mat-card-content>
        <button mat-raised-button color="accent" routerLink="/mascotas">Ver Mascotas</button>
      </mat-card>

      <mat-card class="card">
        <mat-card-title>Responsables</mat-card-title>
        <mat-card-content>
          <h2>{{ totalResponsables }}</h2>
          <p>Total registrados</p>
        </mat-card-content>
        <button mat-raised-button color="warn" routerLink="/responsables">Ver Responsables</button>
      </mat-card>
    </div>

    <section class="actions">
      <button mat-stroked-button color="primary" routerLink="/estadisticas">📊 Ver estadísticas</button>
    </section>
  `,
  styles: [`
    h1 { text-align: center; margin-bottom: 20px; }
    .cards {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
    }
    .card {
      width: 250px;
      text-align: center;
      padding: 1rem;
    }
    .actions {
      text-align: center;
      margin-top: 30px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalClientes = 0;
  totalMascotas = 0;
  totalResponsables = 0;

  constructor(
    private clientesService: ClientesService,
    private mascotasService: MascotasService,
    private responsablesService: ResponsablesService
  ) {}

  ngOnInit(): void {
    this.clientesService.listar().subscribe(c => this.totalClientes = c.length);
    this.mascotasService.listar().subscribe(m => this.totalMascotas = m.length);
    this.responsablesService.listar().subscribe(r => this.totalResponsables = r.length);
  }
}

