import { RevelarDirective } from '@shared/ui/revelar.directive';
import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ImpactoApiService } from '@core/api';
import { ContadorAnimadoComponent } from './contador-animado.component';
import { SeccionTituloComponent } from './seccion-titulo.component';
import { TPipe } from '@shared/pipes/t.pipe';

/**
 * US20 (vista pública) — Cifras en vivo de GET /api/impacto/plataforma.
 * Si el backend no responde, la sección se oculta sin mostrar error al visitante.
 */
@Component({
  selector: 'app-impacto-resumen',
  imports: [TPipe, RevelarDirective, RouterLink, ContadorAnimadoComponent, SeccionTituloComponent],
  template: `
    @if (impacto.value(); as i) {
      <section class="ir" id="impacto" aria-labelledby="ir-titulo">
        <div class="contenedor">
          <app-seccion-titulo
            idTitulo="ir-titulo"
            [eyebrow]="'Impacto en vivo' | t"
            [titulo]="'Lo que ya rescatamos juntos' | t"
          />
          <dl class="ir__grid" appRevelar="grupo">
            <div class="m m--principal">
              <dt>{{ 'Kilos rescatados' | t }}</dt>
              <dd>
                <app-contador-animado [valor]="i.rescatadoKg" [decimales]="1" /> <small>kg</small>
              </dd>
            </div>
            <div class="m">
              <dt>{{ 'CO₂ evitado' | t }}</dt>
              <dd>
                <app-contador-animado [valor]="i.co2EvitadoKg" [decimales]="1" /> <small>kg</small>
              </dd>
            </div>
            <div class="m">
              <dt>{{ 'Comercios activos' | t }}</dt>
              <dd><app-contador-animado [valor]="i.comerciosActivos" /></dd>
            </div>
            <div class="m">
              <dt>{{ 'Organizaciones sociales' | t }}</dt>
              <dd><app-contador-animado [valor]="i.organizacionesActivas" /></dd>
            </div>
          </dl>
          @if (conEnlace()) {
            <p class="ir__mas">
              <a routerLink="/nuestro-impacto">{{ 'Ver el detalle del impacto →' | t }}</a>
            </p>
          }
        </div>
      </section>
    }
  `,
  styles: `
    .ir {
      padding: 4.5rem 0;
      background: linear-gradient(160deg, var(--verde-oscuro), var(--verde));
      color: #fff;
    }
    :host ::ng-deep .ir .st__eyebrow {
      color: #ecfdf5;
    }
    :host ::ng-deep .ir h2 {
      color: #fff;
    }
    .ir__grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
      margin: 0;
    }
    .m {
      min-width: 0;
      container-type: inline-size;
      padding: clamp(1rem, 4vw, 1.5rem);
      border-radius: var(--radio-lg);
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    dt {
      overflow-wrap: anywhere;
      hyphens: auto;
      font-size: 0.9375rem;
      opacity: 0.9;
    }
    dd {
      margin: 0.25rem 0 0;
      /* Relativo al ancho de la tarjeta (no de la ventana): no se sale en tablet ni en 320 px. */
      font-size: clamp(1.25rem, 15cqi, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
    }
    dd small {
      margin-left: 0.25rem;
      font-size: 1rem;
      font-weight: 600;
      opacity: 0.85;
    }
    .ir__mas {
      text-align: center;
      margin: 2rem 0 0;
    }
    .ir__mas a {
      color: #fff;
      font-weight: 600;
    }
    @media (min-width: 900px) {
      .ir__grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  `,
})
export class ImpactoResumenComponent {
  private readonly api = inject(ImpactoApiService);
  readonly conEnlace = input(true);
  protected readonly impacto = rxResource({ stream: () => this.api.plataforma(true) });
}
