import { Component, signal } from '@angular/core';
import { TPipe } from '@shared/pipes/t.pipe';

const CLAVE_GUIA = 'sobracero.guia-consumidor.oculta';

interface PasoGuia {
  icono: string;
  titulo: string;
  texto: string;
}

/**
 * PARTE 3 · Guía didáctica "¿Cómo funciona?" para el consumidor.
 * Explica el flujo en 3 pasos (buscar → reservar y pagar → recoger con código).
 * Se puede ocultar y la preferencia se recuerda en este navegador (localStorage).
 */
@Component({
  imports: [TPipe],
  selector: 'app-guia-consumidor',
  template: `
    @if (visible()) {
      <section class="guia" aria-labelledby="guia-titulo">
        <div class="guia__cabecera">
          <h2 id="guia-titulo">{{ '¿Cómo funciona SobraCero?' | t }}</h2>
          <button
            type="button"
            class="guia__cerrar"
            (click)="ocultar()"
            [attr.aria-label]="'Ocultar guía' | t"
          >
            ✕
          </button>
        </div>
        <ol class="guia__pasos">
          @for (p of pasos; track p.titulo; let i = $index) {
            <li class="paso">
              <span class="paso__numero" aria-hidden="true">{{ i + 1 }}</span>
              <span class="paso__icono" aria-hidden="true">{{ p.icono }}</span>
              <div>
                <h3>{{ p.titulo | t }}</h3>
                <p>{{ p.texto | t }}</p>
              </div>
            </li>
          }
        </ol>
        <p class="guia__nota">
          {{
            '🤝 Lo que no se vende ni se recoge se dona a organizaciones sociales. ¡Nada se pierde!'
              | t
          }}
        </p>
      </section>
    } @else {
      <button type="button" class="enlace guia__abrir" (click)="mostrar()">
        {{ '❔ ¿Cómo funciona?' | t }}
      </button>
    }
  `,
  styles: `
    .guia {
      margin-bottom: 1rem;
      padding: 1rem;
      border: 1px solid var(--borde);
      border-left: 4px solid var(--verde);
      border-radius: var(--radio-lg);
      background: var(--superficie);
      box-shadow: var(--sombra-1);
    }
    .guia__cabecera {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    h2 {
      margin: 0;
      font-size: 1rem;
    }
    .guia__cerrar {
      min-width: 36px;
      min-height: 36px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--texto-suave);
      font: inherit;
      cursor: pointer;
    }
    .guia__cerrar:hover,
    .guia__cerrar:focus-visible {
      background: var(--gris-claro);
    }
    .guia__pasos {
      display: grid;
      gap: 0.75rem;
      margin: 0.75rem 0;
      padding: 0;
      list-style: none;
    }
    @media (min-width: 900px) {
      .guia__pasos {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    .paso {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }
    .paso__numero {
      display: grid;
      place-items: center;
      flex: none;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--verde);
      color: var(--blanco);
      font-size: 0.75rem;
      font-weight: 700;
    }
    .paso__icono {
      font-size: 1.25rem;
      line-height: 1.2;
    }
    h3 {
      margin: 0;
      font-size: 0.9375rem;
    }
    .paso p {
      margin: 0.125rem 0 0;
      font-size: 0.8125rem;
      color: var(--texto-suave);
    }
    .guia__nota {
      margin: 0;
      font-size: 0.8125rem;
      color: var(--texto-suave);
    }
    .guia__abrir {
      display: inline-block;
      margin-bottom: 0.75rem;
      padding: 0.25rem 0;
    }
  `,
})
export class GuiaConsumidorComponent {
  protected readonly pasos: PasoGuia[] = [
    {
      icono: '🔎',
      titulo: 'Encuentra ofertas',
      texto: 'Mira en la lista o el mapa la comida que sobró hoy en comercios cerca de ti.',
    },
    {
      icono: '💳',
      titulo: 'Reserva y paga',
      texto: 'Elige la cantidad y paga en la app. Recibirás un código de reserva.',
    },
    {
      icono: '🛍️',
      titulo: 'Recoge a tiempo',
      texto: 'Ve al local dentro del horario de recojo y muestra tu código en "Mis reservas".',
    },
  ];

  protected readonly visible = signal(!this.leerOculta());

  ocultar(): void {
    this.visible.set(false);
    this.guardarOculta(true);
  }

  mostrar(): void {
    this.visible.set(true);
    this.guardarOculta(false);
  }

  private leerOculta(): boolean {
    try {
      return localStorage.getItem(CLAVE_GUIA) === '1';
    } catch {
      return false;
    }
  }

  private guardarOculta(oculta: boolean): void {
    try {
      if (oculta) localStorage.setItem(CLAVE_GUIA, '1');
      else localStorage.removeItem(CLAVE_GUIA);
    } catch {
      // Sin acceso a localStorage: la guía solo se oculta en esta visita.
    }
  }
}
