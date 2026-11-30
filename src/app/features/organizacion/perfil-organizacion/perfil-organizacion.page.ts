import { Component, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ImpactoApiService, OrganizacionesApiService } from '@core/api';
import { NotificadorService } from '@core/utils/notificador.service';
import { KgPipe } from '@shared/pipes/kg.pipe';
import { EstadoBadgeComponent } from '@shared/ui/estado-badge.component';
import { PageHeaderComponent } from '@shared/ui/page-header.component';
import { SpinnerComponent } from '@shared/ui/spinner.component';
import { TPipe } from '@shared/pipes/t.pipe';
import { I18nService } from '@core/i18n/i18n.service';

/**
 * PARTE 5 · US14 + US19 — Mi organización: capacidad diaria de recojo, calificación SUNAT e impacto recibido.
 */
@Component({
  selector: 'app-perfil-organizacion-page',
  imports: [
    TPipe,
    FormsModule,
    PageHeaderComponent,
    SpinnerComponent,
    EstadoBadgeComponent,
    KgPipe,
  ],
  template: `
    <app-page-header
      [titulo]="'Mi organización' | t"
      [subtitulo]="'Datos de tu organización y capacidad de recojo.' | t"
    />
    @if (org.isLoading()) {
      <app-spinner />
    } @else if (org.value(); as o) {
      @if (o.estado === 'PENDIENTE') {
        <p class="aviso aviso--pendiente">
          {{
            '⏳ Tu organización está en revisión. Recibirás donaciones cuando un administrador la valide.'
              | t
          }}
        </p>
      } @else if (o.estado === 'RECHAZADA') {
        <p class="aviso aviso--rechazada">
          {{ 'Tu registro fue rechazado.' | t }}
          @if (o.motivoRechazo) {
            {{ 'Motivo:' | t }} {{ o.motivoRechazo }}.
          }
        </p>
      }

      @if (impacto.value(); as i) {
        <dl class="impacto">
          <div>
            <dt>{{ 'Kilos recibidos' | t }}</dt>
            <dd>{{ i.recibidoKg | kg }}</dd>
          </div>
          <div>
            <dt>{{ 'Recojos completados' | t }}</dt>
            <dd>{{ i.donacionesCompletadas }}</dd>
          </div>
          <div>
            <dt>{{ 'CO₂ evitado' | t }}</dt>
            <dd>{{ i.co2EvitadoKg | kg }}</dd>
          </div>
        </dl>
      }

      <div class="po">
        <section class="tarjeta">
          <div class="cab">
            <h2>{{ o.nombre }}</h2>
            <app-estado-badge [estado]="o.estado" />
          </div>
          <dl class="datos">
            <div>
              <dt>{{ 'Dirección' | t }}</dt>
              <dd>{{ o.direccion ?? '—' }}</dd>
            </div>
            <div>
              <dt>{{ 'Ubicación' | t }}</dt>
              <dd>{{ o.latitud.toFixed(5) }}, {{ o.longitud.toFixed(5) }}</dd>
            </div>
            <div>
              <dt>{{ 'Calificación SUNAT' | t }}</dt>
              <dd>
                @if (o.deducibleSunat) {
                  <span class="ok">{{ '✔ Entidad perceptora: donaciones deducibles' | t }}</span>
                } @else {
                  <span class="texto-suave">{{ 'Sin calificación registrada' | t }}</span>
                }
              </dd>
            </div>
          </dl>
        </section>

        <form class="tarjeta" (ngSubmit)="guardar()">
          <h2>{{ 'Capacidad de recojo' | t }}</h2>
          <p class="texto-suave">
            {{
              'Solo te ofreceremos donaciones que entren en tu capacidad diaria. Déjalo vacío si no tienes límite.'
                | t
            }}
          </p>
          <div class="campo">
            <label for="cap">{{ 'Kilos por día' | t }}</label>
            <input
              id="cap"
              name="cap"
              type="number"
              min="0"
              step="1"
              [placeholder]="'Sin límite' | t"
              [ngModel]="capacidad()"
              (ngModelChange)="capacidad.set($event)"
            />
          </div>
          <button type="submit" class="btn btn--primario" [disabled]="guardando()">
            {{ (guardando() ? 'Guardando…' : 'Guardar capacidad') | t }}
          </button>
        </form>
      </div>
    }
  `,
  styles: `
    .aviso {
      padding: 1rem;
      border-radius: var(--radio);
      margin: 0 0 1rem;
    }
    .aviso--pendiente {
      background: var(--tinte-naranja-bg);
      color: var(--tinte-naranja-texto);
    }
    .aviso--rechazada {
      background: var(--tinte-rojo-bg);
      color: var(--tinte-rojo-texto);
    }
    :host {
      container: resumen / inline-size;
    }
    .impacto {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.75rem;
      margin: 0 0 1rem;
    }
    .impacto > div {
      min-width: 0;
      padding: 1rem;
      border-radius: var(--radio);
      background: var(--tinte-verde-bg);
      border: 1px solid var(--tinte-verde-borde);
    }
    .impacto dt {
      font-size: 0.8125rem;
      color: var(--verde-oscuro);
    }
    .impacto dd {
      overflow-wrap: anywhere;
      font-variant-numeric: tabular-nums;
      margin: 0.25rem 0 0;
      font-size: 1.375rem;
      font-weight: 800;
      color: var(--verde-oscuro);
    }
    .po {
      display: grid;
      gap: 1rem;
    }
    .cab {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }
    h2 {
      margin: 0;
      font-size: 1.1875rem;
    }
    .datos {
      display: grid;
      gap: 0.875rem;
      margin: 1.25rem 0 0;
    }
    .datos dt {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--texto-suave);
    }
    .datos dd {
      margin: 0.125rem 0 0;
      font-weight: 600;
    }
    .ok {
      color: var(--verde-oscuro);
    }
    form {
      display: grid;
      gap: 1rem;
      align-content: start;
    }
    form p {
      margin: 0;
    }
    @media (min-width: 900px) {
      .po {
        grid-template-columns: 1.3fr 1fr;
        align-items: start;
      }
    }
    /* En contenedores angostos: 2 columnas y la última tarjeta (montos) ocupa toda la fila. */
    @container resumen (max-width: 440px) {
      .impacto {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .impacto > :last-child {
        grid-column: 1 / -1;
      }
    }
  `,
})
export class PerfilOrganizacionPage {
  private readonly i18nTxt = inject(I18nService);
  private readonly orgApi = inject(OrganizacionesApiService);
  private readonly impactoApi = inject(ImpactoApiService);
  private readonly notificador = inject(NotificadorService);

  protected readonly org = rxResource({ stream: () => this.orgApi.yo() });
  protected readonly impacto = rxResource({ stream: () => this.impactoApi.organizacion() });
  protected readonly capacidad = signal<number | null>(null);
  protected readonly guardando = signal(false);

  constructor() {
    effect(() => {
      const o = this.org.value();
      if (o) this.capacidad.set(o.capacidadDiariaKg ?? null);
    });
  }

  guardar(): void {
    const v = this.capacidad();
    const valor = v === null || (v as unknown) === '' ? null : Number(v);
    if (valor !== null && (isNaN(valor) || valor < 0)) {
      this.notificador.error('La capacidad no puede ser negativa.');
      return;
    }
    this.guardando.set(true);
    this.orgApi.actualizarCapacidad(valor).subscribe({
      next: (o) => {
        this.org.set(o);
        this.notificador.exito(
          valor === null
            ? 'Capacidad: sin límite.'
            : this.i18nTxt.f('Capacidad actualizada a {valor} kg por día.', { valor }),
        );
        this.guardando.set(false);
      },
      error: () => this.guardando.set(false),
    });
  }
}
