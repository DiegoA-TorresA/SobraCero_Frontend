import { Component, input } from '@angular/core';
import { TPipe } from '@shared/pipes/t.pipe';

/** Métrica grande: <app-tarjeta-metrica icono="🌱" etiqueta="Kilos rescatados" valor="120 kg" detalle="..." tono="verde" /> */
@Component({
  imports: [TPipe],
  selector: 'app-tarjeta-metrica',
  template: `
    <div class="tm" [class]="'tm tm--' + tono()">
      <p class="tm__etiqueta">
        <span aria-hidden="true">{{ icono() }}</span> {{ etiqueta() | t }}
      </p>
      <p class="tm__valor">{{ valor() }}</p>
      @if (detalle()) {
        <p class="tm__detalle">{{ detalle() | t }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
      container-type: inline-size;
    }
    .tm {
      height: 100%;
      padding: clamp(0.875rem, 8cqi, 1.25rem);
      border-radius: var(--radio-lg);
      background: var(--superficie);
      border: 1px solid var(--borde);
    }
    .tm--verde {
      background: var(--tinte-verde-bg);
      border-color: var(--tinte-verde-borde);
    }
    .tm--naranja {
      background: var(--tinte-naranja-bg);
      border-color: var(--tinte-naranja-borde);
    }
    .tm--rojo {
      background: var(--tinte-rojo-bg);
      border-color: var(--tinte-rojo-borde);
    }
    .tm__etiqueta {
      overflow-wrap: anywhere;
      hyphens: auto;
      margin: 0;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--texto-suave);
    }
    .tm__valor {
      margin: 0.375rem 0 0;
      /* Escala con el ancho de la tarjeta: "3,211.5 kg" cabe incluso en 2 columnas a 320 px. */
      font-size: clamp(1.125rem, 15cqi, 1.75rem);
      overflow-wrap: anywhere;
      font-weight: 800;
      letter-spacing: -0.01em;
      font-variant-numeric: tabular-nums;
    }
    .tm--verde .tm__valor {
      color: var(--verde-oscuro);
    }
    .tm--rojo .tm__valor {
      color: var(--tinte-rojo-texto-fuerte);
    }
    .tm__detalle {
      margin: 0.25rem 0 0;
      font-size: 0.8125rem;
      color: var(--texto-suave);
    }
  `,
})
export class TarjetaMetricaComponent {
  readonly icono = input('');
  readonly etiqueta = input.required<string>();
  readonly valor = input.required<string>();
  readonly detalle = input<string>();
  readonly tono = input<'neutro' | 'verde' | 'naranja' | 'rojo'>('neutro');
}
