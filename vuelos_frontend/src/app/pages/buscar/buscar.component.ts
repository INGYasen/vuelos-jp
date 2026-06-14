import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, finalize, of } from 'rxjs';

import { ReservasService } from '../../core/services/reservas.service';
import { ToastService } from '../../core/services/toast.service';
import { ReservaResponse } from '../../core/models/reserva.model';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';

interface ResultadoFallido {
  tipo: 'no_encontrada' | 'error';
  mensaje: string;
}

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent, DatePipe],
  templateUrl: './buscar.component.html',
})
export class BuscarComponent {
  private reservasSvc = inject(ReservasService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    documento: ['', [Validators.required, Validators.minLength(4)]],
    numero_vuelo: ['', [Validators.required, Validators.minLength(2)]],
  });

  cargando = signal(false);
  reserva = signal<ReservaResponse | null>(null);
  fallo = signal<ResultadoFallido | null>(null);

  diasRestantes = computed<number | null>(() => {
    const r = this.reserva();
    if (!r) return null;
    const ahora = new Date();
    const salida = new Date(r.vuelo.fecha_salida);
    const ms = salida.getTime() - ahora.getTime();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  });

  estadoFecha = computed<'pasado' | 'hoy' | 'urgente' | 'normal'>(() => {
    const d = this.diasRestantes();
    if (d == null) return 'normal';
    if (d < 0) return 'pasado';
    if (d === 0) return 'hoy';
    if (d <= 3) return 'urgente';
    return 'normal';
  });

  buscar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { documento, numero_vuelo } = this.form.getRawValue();
    this.reserva.set(null);
    this.fallo.set(null);
    this.cargando.set(true);

    this.reservasSvc
      .search(documento!.trim(), numero_vuelo!.trim())
      .pipe(
        catchError((err: HttpErrorResponse) => {
          if (err.status === 404) {
            this.fallo.set({
              tipo: 'no_encontrada',
              mensaje:
                'No se encontro ninguna reserva con ese documento y numero de vuelo.',
            });
          } else {
            this.fallo.set({
              tipo: 'error',
              mensaje: 'Ocurrio un error al buscar. Intenta nuevamente.',
            });
            console.error(err);
          }
          return of(null);
        }),
        finalize(() => this.cargando.set(false))
      )
      .subscribe((res) => {
        if (res) {
          this.reserva.set(res);
          this.toast.success('Reserva encontrada');
        }
      });
  }

  reset(): void {
    this.form.reset({ documento: '', numero_vuelo: '' });
    this.reserva.set(null);
    this.fallo.set(null);
  }
}
