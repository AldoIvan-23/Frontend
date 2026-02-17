import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Veterinaria } from '../models/veterinaria.model';
import { environment } from '../../assets/environments/environment';

@Injectable({ providedIn: 'root' })
export class VeterinariaService {
  private apiUrl = `${environment.apiUrl}/veterinaria`;

  constructor(private http: HttpClient) {}

  obtenerDatos(): Observable<Veterinaria[]> {
    return this.http.get<Veterinaria[]>(this.apiUrl);
  }
}
