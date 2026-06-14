import { Equipaje } from './equipaje.model';
import { Vuelo } from './vuelo.model';

export interface EquipajePasajeroRequest {
  equipaje: number;
  cantidad: number;
}

export interface PasajeroRequest {
  nombre: string;
  documento: string;
  equipaje: EquipajePasajeroRequest[];
}

export interface ReservaRequest {
  vuelo: number;
  pasajeros: PasajeroRequest[];
}

export interface EquipajePasajeroResponse {
  id: number;
  equipaje: Equipaje;
  cantidad: number;
  subtotal: string;
}

export interface PasajeroResponse {
  id: number;
  nombre: string;
  documento: string;
  equipaje: EquipajePasajeroResponse[];
}

export interface ReservaResponse {
  id: number;
  vuelo: Vuelo;
  total: string;
  creado: string;
  pasajeros: PasajeroResponse[];
}
