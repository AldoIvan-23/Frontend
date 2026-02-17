import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
  ],
  template: `
  <mat-sidenav-container class="main-container">
    <mat-sidenav mode="side" opened class="sidenav">
      <mat-toolbar color="primary">🐾 Veterinaria</mat-toolbar>
      <mat-nav-list>
        <a mat-list-item routerLink="/clientes">Clientes</a>
        <a mat-list-item routerLink="/veterinaria">Veterinaria</a>
        <a mat-list-item routerLink="/responsables">Responsables</a>
        <a mat-list-item routerLink="/mascotas">Mascotas</a>
      </mat-nav-list>
    </mat-sidenav>

    <mat-sidenav-content>
      <mat-toolbar color="primary">
        <button mat-icon-button><mat-icon>menu</mat-icon></button>
        <span>Panel de Control</span>
      </mat-toolbar>
      <div class="content">
        <router-outlet></router-outlet>
      </div>
    </mat-sidenav-content>
  </mat-sidenav-container>
  `,
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {}
