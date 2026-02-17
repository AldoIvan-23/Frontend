import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Responsable } from '../models/responsable.model';
import { environment } from '../../assets/environments/environment';

@Injectable({ providedIn: 'root' })
export class ResponsablesService {
  private apiUrl = `${environment.apiUrl}/responsables`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Responsable[]> {
    return this.http.get<Responsable[]>(this.apiUrl);
  }

  crear(responsable: Responsable): Observable<Responsable> {
    return this.http.post<Responsable>(this.apiUrl, responsable);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
