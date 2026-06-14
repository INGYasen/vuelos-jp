import {
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { VuelosService } from '../../core/services/vuelos.service';
import { EquipajesService } from '../../core/services/equipajes.service';
import { ReservasService } from '../../core/services/reservas.service';
import { ToastService } from '../../core/services/toast.service';

import { OrdenVuelo, Vuelo } from '../../core/models/vuelo.model';
import { Equipaje } from '../../core/models/equipaje.model';
import { ReservaRequest, ReservaResponse } from '../../core/models/reserva.model';

import { SpinnerComponent } from '../../shared/spinner/spinner.component';

type Paso = 'vuelos' | 'pasajeros' | 'boleta';

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    SpinnerComponent,
    DatePipe,
    DecimalPipe,
  ],
  templateUrl: './reserva.component.html',
})
export class ReservaComponent implements OnInit {
  private vuelosSvc = inject(VuelosService);
  private equipajesSvc = inject(EquipajesService);
  private reservasSvc = inject(ReservasService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  paso = signal<Paso>('vuelos');

  vuelos = signal<Vuelo[]>([]);
  cargandoVuelos = signal(false);
  orden = signal<OrdenVuelo>('numero');

  equipajes = signal<Equipaje[]>([]);
  cargandoEquipajes = signal(false);

  vueloSeleccionado = signal<Vuelo | null>(null);

  form: FormGroup = this.fb.group({
    cantidad: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
    pasajeros: this.fb.array([]),
  });

  enviando = signal(false);
  boleta = signal<ReservaResponse | null>(null);

  /**
   * Tick que se incrementa con cada `valueChanges` del form.
   * Es la forma de "subscribirse" a Reactive Forms desde un computed()
   * (los signals no observan formularios reactivos por si solos).
   */
  totalEstimadoTick = signal(0);

  totalEstimado = computed(() => {
    this.totalEstimadoTick();
    const vuelo = this.vueloSeleccionado();
    if (!vuelo) return 0;
    const cantidad = Number(this.form.get('cantidad')?.value ?? 0);
    const baseVuelo = Number(vuelo.precio) * cantidad;
    let totalEquipaje = 0;
    for (const p of this.pasajerosArray.controls) {
      const eqs = (p.get('equipaje') as FormArray).controls;
      for (const e of eqs) {
        const id = Number(e.get('equipaje')?.value);
        const cant = Number(e.get('cantidad')?.value ?? 0);
        const equipaje = this.equipajes().find((x) => x.id === id);
        if (equipaje) {
          totalEquipaje += Number(equipaje.costo) * cant;
        }
      }
    }
    return baseVuelo + totalEquipaje;
  });

  totalEquipajeExtra = computed(() => {
    this.totalEstimadoTick();
    let total = 0;
    for (const p of this.pasajerosArray.controls) {
      const eqs = (p.get('equipaje') as FormArray).controls;
      for (const e of eqs) {
        const id = Number(e.get('equipaje')?.value);
        const cant = Number(e.get('cantidad')?.value ?? 0);
        const equipaje = this.equipajes().find((x) => x.id === id);
        if (equipaje) {
          total += Number(equipaje.costo) * cant;
        }
      }
    }
    return total;
  });

  totalVuelo = computed(() => {
    this.totalEstimadoTick();
    const vuelo = this.vueloSeleccionado();
    if (!vuelo) return 0;
    const cantidad = Number(this.form.get('cantidad')?.value ?? 0);
    return Number(vuelo.precio) * cantidad;
  });

  protected readonly Math = Math;

  /** Devuelve la duracion del vuelo formateada (ej: "1h 35m"). */
  duracion(v: { fecha_salida: string; fecha_llegada: string }): string {
    const ms = new Date(v.fecha_llegada).getTime() - new Date(v.fecha_salida).getTime();
    if (Number.isNaN(ms) || ms <= 0) return '--';
    const totalMin = Math.round(ms / 60000);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return h > 0 ? `${h}h ${m.toString().padStart(2, '0')}m` : `${m}m`;
  }

  ngOnInit(): void {
    this.cargarVuelos();
    this.cargarEquipajes();
    this.form.valueChanges.subscribe(() => this.totalEstimadoTick.update((v) => v + 1));
  }

  get pasajerosArray(): FormArray {
    return this.form.get('pasajeros') as FormArray;
  }

  cargarVuelos(): void {
    this.cargandoVuelos.set(true);
    this.vuelosSvc
      .list(this.orden())
      .pipe(
        catchError((err) => {
          this.toast.error('No se pudo cargar la lista de vuelos');
          console.error(err);
          return of([] as Vuelo[]);
        }),
        finalize(() => this.cargandoVuelos.set(false))
      )
      .subscribe((data) => this.vuelos.set(data));
  }

  cargarEquipajes(): void {
    this.cargandoEquipajes.set(true);
    this.equipajesSvc
      .list()
      .pipe(
        catchError((err) => {
          this.toast.error('No se pudo cargar el catalogo de equipajes');
          console.error(err);
          return of([] as Equipaje[]);
        }),
        finalize(() => this.cargandoEquipajes.set(false))
      )
      .subscribe((data) => this.equipajes.set(data));
  }

  cambiarOrden(nuevo: OrdenVuelo): void {
    if (this.orden() === nuevo) return;
    this.orden.set(nuevo);
    this.cargarVuelos();
  }

  seleccionarVuelo(v: Vuelo): void {
    this.vueloSeleccionado.set(v);
    this.form.patchValue({ cantidad: 1 });
    this.pasajerosArray.clear();
    this.regenerarPasajeros(1);
    this.paso.set('pasajeros');
  }

  cambiarCantidad(): void {
    const n = Number(this.form.get('cantidad')?.value ?? 1);
    if (n < 1 || Number.isNaN(n)) {
      this.form.patchValue({ cantidad: 1 });
      return;
    }
    this.regenerarPasajeros(n);
  }

  private regenerarPasajeros(n: number): void {
    const current = this.pasajerosArray.length;
    if (n > current) {
      for (let i = current; i < n; i++) {
        this.pasajerosArray.push(this.nuevoPasajeroGroup());
      }
    } else if (n < current) {
      for (let i = current; i > n; i--) {
        this.pasajerosArray.removeAt(i - 1);
      }
    }
  }

  private nuevoPasajeroGroup(): FormGroup {
    return this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      documento: ['', [Validators.required, Validators.minLength(4)]],
      equipaje: this.fb.array([]),
    });
  }

  equipajeArray(i: number): FormArray {
    return this.pasajerosArray.at(i).get('equipaje') as FormArray;
  }

  agregarEquipaje(i: number): void {
    const arr = this.equipajeArray(i);
    arr.push(
      this.fb.group({
        equipaje: ['', Validators.required],
        cantidad: [1, [Validators.required, Validators.min(1)]],
      })
    );
  }

  quitarEquipaje(i: number, j: number): void {
    this.equipajeArray(i).removeAt(j);
  }

  subtotalEquipaje(i: number, j: number): number {
    const ctrl = this.equipajeArray(i).at(j);
    const id = Number(ctrl.get('equipaje')?.value);
    const cant = Number(ctrl.get('cantidad')?.value ?? 0);
    const eq = this.equipajes().find((x) => x.id === id);
    return eq ? Number(eq.costo) * cant : 0;
  }

  volverAVuelos(): void {
    this.paso.set('vuelos');
    this.vueloSeleccionado.set(null);
    this.pasajerosArray.clear();
    this.boleta.set(null);
  }

  confirmarReserva(): void {
    if (this.form.invalid || !this.vueloSeleccionado()) {
      this.form.markAllAsTouched();
      this.toast.warning('Completa todos los campos obligatorios');
      return;
    }
    const vuelo = this.vueloSeleccionado()!;
    const raw = this.form.getRawValue() as {
      cantidad: number;
      pasajeros: {
        nombre: string;
        documento: string;
        equipaje: { equipaje: number | string; cantidad: number }[];
      }[];
    };

    const body: ReservaRequest = {
      vuelo: vuelo.id,
      pasajeros: raw.pasajeros.map((p) => ({
        nombre: p.nombre.trim(),
        documento: p.documento.trim(),
        equipaje: (p.equipaje || [])
          .filter((e) => e.equipaje !== '' && e.equipaje != null)
          .map((e) => ({
            equipaje: Number(e.equipaje),
            cantidad: Number(e.cantidad),
          })),
      })),
    };

    this.enviando.set(true);
    this.reservasSvc
      .create(body)
      .pipe(
        finalize(() => this.enviando.set(false)),
        catchError((err) => {
          this.toast.error('No se pudo registrar la reserva');
          console.error(err);
          return of(null);
        })
      )
      .subscribe((res) => {
        if (res) {
          this.boleta.set(res);
          this.paso.set('boleta');
          this.toast.success('Reserva confirmada!');
        }
      });
  }

  nuevaReserva(): void {
    this.boleta.set(null);
    this.vueloSeleccionado.set(null);
    this.form.reset({ cantidad: 1 });
    this.pasajerosArray.clear();
    this.paso.set('vuelos');
    this.cargarVuelos();
  }
}
