import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-4 right-4 z-50 w-96 max-w-[calc(100vw-2rem)] space-y-2">
      @for (t of toast.toasts(); track t.id) {
        <div
          class="flex items-start gap-3 rounded-lg border px-4 py-3 shadow-soft"
          [ngClass]="bgFor(t.type)"
        >
          <div class="mt-0.5">
            <span class="inline-block h-2.5 w-2.5 rounded-full" [ngClass]="dotFor(t.type)"></span>
          </div>
          <div class="flex-1 text-sm font-medium leading-snug" [ngClass]="textFor(t.type)">
            {{ t.message }}
          </div>
          <button
            (click)="toast.dismiss(t.id)"
            class="text-current opacity-60 hover:opacity-100 text-lg leading-none"
            aria-label="Cerrar"
          >
            &times;
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastContainerComponent {
  toast = inject(ToastService);

  bgFor(type: string) {
    switch (type) {
      case 'success': return 'bg-emerald-50 border-emerald-200';
      case 'error':   return 'bg-rose-50 border-rose-200';
      case 'warning': return 'bg-amber-50 border-amber-200';
      default:        return 'bg-sky-50 border-sky-200';
    }
  }
  textFor(type: string) {
    switch (type) {
      case 'success': return 'text-emerald-800';
      case 'error':   return 'text-rose-800';
      case 'warning': return 'text-amber-800';
      default:        return 'text-sky-800';
    }
  }
  dotFor(type: string) {
    switch (type) {
      case 'success': return 'bg-emerald-500';
      case 'error':   return 'bg-rose-500';
      case 'warning': return 'bg-amber-500';
      default:        return 'bg-sky-500';
    }
  }
}
