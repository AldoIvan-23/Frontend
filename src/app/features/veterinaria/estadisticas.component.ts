import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientesService } from '../../core/services/clientes.service';
import { MascotasService } from '../../core/services/mascotas.service';
import { ResponsablesService } from '../../core/services/responsables.service';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule, MatCardModule, RouterLink],
  template: `
    <h2>Estadísticas Generales</h2>

    <section class="stats">
      <mat-card>
        <h3>Clientes con más de 1 mascota</h3>
        <p>{{ clientesConVariasMascotas }}</p>
      </mat-card>

      <mat-card>
        <h3>Promedio de edad de mascotas</h3>
        <p>{{ promedioEdadMascotas }} años</p>
      </mat-card>

      <mat-card>
        <h3>Total Responsables Registrados</h3>
        <p>{{ totalResponsables }}</p>
      </mat-card>
    </section>

    <div class="back">
      <a routerLink="/" class="btn-volver">← Volver al Dashboard</a>
    </div>
  `,
  styles: [`
    h2 { text-align: center; margin-bottom: 30px; }
    .stats {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
    }
    mat-card {
      width: 280px;
      text-align: center;
      padding: 1rem;
      box-shadow: 0 3px 8px rgba(0,0,0,0.15);
    }
    .btn-volver {
      display: inline-block;
      margin-top: 30px;
      text-decoration: none;
      color: #1976d2;
      font-weight: bold;
    }
    .back {
      text-align: center;
    }
  `]
})
export class EstadisticasComponent implements OnInit {
  clientesConVariasMascotas = 0;
  promedioEdadMascotas = 0;
  totalResponsables = 0;

  constructor(
    private clientesService: ClientesService,
    private mascotasService: MascotasService,
    private responsablesService: ResponsablesService
  ) {}

  ngOnInit(): void {
    this.mascotasService.listar().subscribe(mascotas => {
      const agrupadas = mascotas.reduce((acc: any, m) => {
        if (!m.clienteId) return acc;
        acc[m.clienteId] = (acc[m.clienteId] || 0) + 1;
        return acc;
      }, {});
      this.clientesConVariasMascotas = Object.values(agrupadas).filter((c: any) => c > 1).length;
      const totalEdades = mascotas.filter(m => m.edad).reduce((s, m) => s + (m.edad || 0), 0);
      this.promedioEdadMascotas = mascotas.length > 0 ? (totalEdades / mascotas.length).toFixed(1) as any : 0;
    });

    this.responsablesService.listar().subscribe(r => this.totalResponsables = r.length);
  }
}
