import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { catchError, finalize, of } from 'rxjs';

import { ReservasService } from '../../core/services/reservas.service';
import { ToastService } from '../../core/services/toast.service';
import { ReservaResponse } from '../../core/models/reserva.model';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent, DatePipe, DecimalPipe],
  templateUrl: './reservas.component.html',
})
export class ReservasComponent implements OnInit {
  private reservasSvc = inject(ReservasService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  cargando = signal(false);
  reservas = signal<ReservaResponse[]>([]);
  expandida = signal<number | null>(null);

  filtroForm = this.fb.group({
    texto: [''],
  });

  filtradas = computed(() => {
    const texto = (this.filtroForm.value.texto ?? '').trim().toLowerCase();
    if (!texto) return this.reservas();
    return this.reservas().filter((r) => {
      if (r.vuelo.numero.toLowerCase().includes(texto)) return true;
      if (r.vuelo.origen.toLowerCase().includes(texto)) return true;
      if (r.vuelo.destino.toLowerCase().includes(texto)) return true;
      if (String(r.id).includes(texto)) return true;
      return r.pasajeros.some(
        (p) =>
          p.nombre.toLowerCase().includes(texto) ||
          p.documento.toLowerCase().includes(texto)
      );
    });
  });

  filtroTick = signal(0);

  ngOnInit(): void {
    this.cargar();
    this.filtroForm.valueChanges.subscribe(() =>
      this.filtroTick.update((v) => v + 1)
    );
  }

  cargar(): void {
    this.cargando.set(true);
    this.reservasSvc
      .list()
      .pipe(
        catchError((err) => {
          this.toast.error('No se pudieron cargar las reservas');
          console.error(err);
          return of([] as ReservaResponse[]);
        }),
        finalize(() => this.cargando.set(false))
      )
      .subscribe((data) => this.reservas.set(data));
  }

  toggle(id: number): void {
    this.expandida.set(this.expandida() === id ? null : id);
  }

  /** Dias restantes para el vuelo (positivo: futuro, negativo: pasado). */
  diasHasta(fechaSalida: string): number {
    const ms = new Date(fechaSalida).getTime() - Date.now();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  }

  estado(fechaSalida: string): 'pasado' | 'hoy' | 'urgente' | 'normal' {
    const d = this.diasHasta(fechaSalida);
    if (d < 0) return 'pasado';
    if (d === 0) return 'hoy';
    if (d <= 3) return 'urgente';
    return 'normal';
  }
}
