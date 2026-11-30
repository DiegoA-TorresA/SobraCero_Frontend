import { Component, computed, effect, inject, signal } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { ServidorEstadoService } from '@core/utils/servidor-estado.service';

/**
 * Aviso flotante mientras el backend despierta (Render plan gratis puede tardar ~1 minuto).
 * Siempre está en el DOM para que la región aria-live anuncie los cambios y la salida pueda animarse.
 */
@Component({
  selector: 'app-aviso-servidor',
  template: `
    <div
      class="aviso"
      [attr.data-visible]="visible()"
      [attr.data-estado]="vista()"
      role="status"
      aria-live="polite"
    >
      @switch (vista()) {
        @case ('despertando') {
          <span class="aviso__rueda" aria-hidden="true"></span>
          <div class="aviso__texto">
            <strong>{{ i18n.t('servidor.despertando') }} {{ servidor.segundos() }} s</strong>
            <span>{{ i18n.t('servidor.despertandoSub') }}</span>
          </div>
        }
        @case ('listo') {
          <span class="aviso__ok" aria-hidden="true">✓</span>
          <div class="aviso__texto">
            <strong>{{ i18n.t('servidor.listo') }}</strong>
          </div>
        }
        @case ('sin-conexion') {
          <span class="aviso__error" aria-hidden="true">!</span>
          <div class="aviso__texto">
            <strong>{{ i18n.t('servidor.sinConexion') }}</strong>
            <span>{{ i18n.t('servidor.sinConexionSub') }}</span>
          </div>
          <button type="button" class="aviso__reintentar" (click)="servidor.despertar()">
            {{ i18n.t('servidor.reintentar') }}
          </button>
        }
      }
    </div>
  `,
  styles: `
    .aviso {
      position: fixed;
      top: calc(0.75rem + env(safe-area-inset-top, 0px));
      left: 50%;
      z-index: 1100;
      display: flex;
      gap: 0.75rem;
      align-items: center;
      width: max-content;
      max-width: calc(100vw - 2rem);
      padding: 0.75rem 1rem;
      border-radius: var(--radio-lg);
      background: var(--superficie);
      color: var(--texto);
      box-shadow: var(--sombra-2);
      border: 1px solid var(--borde);
      /* Entra desde arriba y sale por arriba: mismo eje */
      transform: translate(-50%, 0);
      opacity: 1;
      transition:
        opacity 300ms var(--ease-out),
        transform 300ms var(--ease-out),
        visibility 0s;
    }
    .aviso[data-visible='false'] {
      opacity: 0;
      transform: translate(-50%, -8px);
      visibility: hidden;
      pointer-events: none;
      transition:
        opacity 200ms var(--ease-out),
        transform 200ms var(--ease-out),
        visibility 0s 200ms;
    }
    .aviso__texto {
      display: grid;
      gap: 0.125rem;
      min-width: 0;
      font-size: 0.9375rem;
    }
    .aviso__texto span {
      color: var(--texto-suave);
      font-size: 0.875rem;
    }
    .aviso__texto strong {
      font-variant-numeric: tabular-nums;
    }
    .aviso__rueda {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      border: 3px solid var(--gris-claro);
      border-top-color: var(--verde);
      border-radius: 50%;
      animation: aviso-girar 0.8s linear infinite;
    }
    .aviso__ok,
    .aviso__error {
      flex: none;
      display: grid;
      place-items: center;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 50%;
      color: var(--blanco);
      font-weight: 700;
      font-size: 0.875rem;
    }
    .aviso__ok {
      background: var(--verde);
    }
    .aviso__error {
      background: var(--rojo);
    }
    .aviso[data-estado='sin-conexion'] {
      border-color: var(--tinte-rojo-borde);
    }
    .aviso__reintentar {
      flex: none;
      min-height: 36px;
      padding: 0.375rem 0.875rem;
      border: 0;
      border-radius: 999px;
      background: var(--verde-oscuro);
      color: var(--blanco);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      touch-action: manipulation;
      transition: transform var(--dur-press) var(--ease-out);
    }
    .aviso__reintentar:active {
      transform: scale(0.97);
    }
    @keyframes aviso-girar {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes aviso-latir {
      50% {
        opacity: 0.4;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .aviso,
      .aviso[data-visible='false'] {
        transform: translate(-50%, 0);
      }
      .aviso__rueda {
        animation: aviso-latir 1.6s ease-in-out infinite;
      }
    }
  `,
})
export class AvisoServidorComponent {
  protected readonly servidor = inject(ServidorEstadoService);
  protected readonly i18n = inject(I18nService);

  /** Muestra "¡Servidor listo!" un momento, solo si el usuario tuvo que esperar. */
  private readonly mostrarListo = signal(false);
  /** Lo último que se mostró, para que el texto no desaparezca mientras el aviso se va. */
  private readonly ultimaVista = signal<'despertando' | 'listo' | 'sin-conexion'>('despertando');

  protected readonly visible = computed(() => {
    const e = this.servidor.estado();
    return e === 'despertando' || e === 'sin-conexion' || (e === 'listo' && this.mostrarListo());
  });
  protected readonly vista = computed(() => {
    const e = this.servidor.estado();
    return e === 'comprobando' ? this.ultimaVista() : e;
  });

  constructor() {
    this.servidor.despertar();
    effect((onCleanup) => {
      const e = this.servidor.estado();
      if (e !== 'comprobando') this.ultimaVista.set(e);
      if (e === 'listo' && this.servidor.huboEspera()) {
        this.mostrarListo.set(true);
        const t = setTimeout(() => this.mostrarListo.set(false), 1600);
        onCleanup(() => clearTimeout(t));
      }
    });
  }
}
