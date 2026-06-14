import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { OrdenVuelo, Vuelo } from '../models/vuelo.model';

@Injectable({ providedIn: 'root' })
export class VuelosService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBase}/vuelos/`;

  list(order?: OrdenVuelo): Observable<Vuelo[]> {
    let params = new HttpParams();
    if (order) {
      params = params.set('order', order);
    }
    return this.http.get<Vuelo[]>(this.baseUrl, { params });
  }
}
