import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Equipaje } from '../models/equipaje.model';

@Injectable({ providedIn: 'root' })
export class EquipajesService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBase}/equipajes/`;

  list(): Observable<Equipaje[]> {
    return this.http.get<Equipaje[]>(this.baseUrl);
  }
}
