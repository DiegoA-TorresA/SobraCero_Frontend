import { Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ReservasApiService } from '@core/api';
import { ReservaVista } from '@core/models';
import { minutosHasta } from '@core/utils/fechas';
import { NotificadorService } from '@core/utils/notificador.service';
import { FechaExactaPipe } from '@shared/pipes/fecha-exacta.pipe';
import { SolesPipe } from '@shared/pipes/soles.pipe';
import { EmptyStateComponent } from '@shared/ui/empty-state.component';
import { EstadoBadgeComponent } from '@shared/ui/estado-badge.component';
import { PageHeaderComponent } from '@shared/ui/page-header.component';
import { SpinnerComponent } from '@shared/ui/spinner.component';
import { TPipe } from '@shared/pipes/t.pipe';
import { I18nService } from '@core/i18n/i18n.service';

type FiltroHistorial = 'todas' | 'RECOGIDA' | 'NO_RECOGIDA';

/**
 * PARTE 3 · US09 + US10 — Mis reservas con el código de reserva.
 * Por recoger: estado PAGADA. Historial: RECOGIDA y NO_RECOGIDA (filtrable por estado).
 * Avisa en rojo cuando faltan 30 minutos o menos para que cierre la ventana (mismo umbral que el recordatorio del backend).
 */
@Component({
  selector: 'app-mis-reservas-page',
  imports: [
    TPipe,
    RouterLink,
    PageHeaderComponent,
    SpinnerComponent,
    EmptyStateComponent,
    EstadoBadgeComponent,
    SolesPipe,
    FechaExactaPipe,
  ],
  templateUrl: './mis-reservas.page.html',
  styleUrl: './mis-reservas.page.scss',
})
export class MisReservasPage {
  private readonly i18nTxt = inject(I18nService);
  private readonly api = inject(ReservasApiService);
  private readonly notificador = inject(NotificadorService);

  protected readonly reservas = rxResource({ stream: () => this.api.mias() });
  protected readonly pestana = signal<'activas' | 'historial'>('activas');
  protected readonly filtroHistorial = signal<FiltroHistorial>('todas');
  protected readonly codigoCopiado = signal<string | null>(null);

  protected readonly activas = computed(() =>
    (this.reservas.value() ?? []).filter((r) => r.estado === 'PAGADA'),
  );
  protected readonly historial = computed(() =>
    (this.reservas.value() ?? []).filter((r) => r.estado !== 'PAGADA'),
  );
  protected readonly recogidas = computed(() =>
    this.historial().filter((r) => r.estado === 'RECOGIDA'),
  );
  protected readonly noRecogidas = computed(() =>
    this.historial().filter((r) => r.estado === 'NO_RECOGIDA'),
  );
  protected readonly historialFiltrado = computed(() => {
    const f = this.filtroHistorial();
    if (f === 'todas') return this.historial();
    return this.historial().filter((r) => r.estado === f);
  });
  protected readonly lista = computed(() =>
    this.pestana() === 'activas' ? this.activas() : this.historialFiltrado(),
  );

  /** Totales para el resumen "Mi ahorro". */
  protected readonly ahorroRecogidas = computed(() =>
    this.recogidas().reduce((s, r) => s + r.monto, 0),
  );

  minutosRestantes(r: ReservaVista): number {
    return minutosHasta(r.recojoHasta);
  }

  urlMapa(r: ReservaVista): string {
    const destino = [r.comercioNombre, r.comercioDireccion, 'Lima, Perú']
      .filter(Boolean)
      .join(', ');
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destino)}`;
  }

  copiar(codigo: string): void {
    navigator.clipboard?.writeText(codigo).then(
      () => {
        this.codigoCopiado.set(codigo);
        this.notificador.info(this.i18nTxt.f('Código {codigo} copiado', { codigo }));
        setTimeout(() => {
          if (this.codigoCopiado() === codigo) this.codigoCopiado.set(null);
        }, 2500);
      },
      () => {},
    );
  }
}
