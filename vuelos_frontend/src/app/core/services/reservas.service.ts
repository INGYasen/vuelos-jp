import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ReservaRequest, ReservaResponse } from '../models/reserva.model';

@Injectable({ providedIn: 'root' })
export class ReservasService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBase}/reservas/`;

  list(): Observable<ReservaResponse[]> {
    return this.http.get<ReservaResponse[]>(this.baseUrl);
  }

  create(body: ReservaRequest): Observable<ReservaResponse> {
    return this.http.post<ReservaResponse>(this.baseUrl, body);
  }

  search(documento: string, numeroVuelo: string): Observable<ReservaResponse> {
    const params = new HttpParams()
      .set('documento', documento)
      .set('numero_vuelo', numeroVuelo);
    return this.http.get<ReservaResponse>(`${this.baseUrl}buscar/`, { params });
  }
}
