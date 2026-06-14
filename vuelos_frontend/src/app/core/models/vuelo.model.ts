export interface Vuelo {
  id: number;
  numero: string;
  origen: string;
  destino: string;
  fecha_salida: string;
  fecha_llegada: string;
  precio: string;
}

export type OrdenVuelo = 'numero' | 'fecha';
