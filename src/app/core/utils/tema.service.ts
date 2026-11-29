import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';

export type Tema = 'claro' | 'oscuro';

/** Misma clave que lee el script de src/index.html para aplicar el tema antes de pintar la página. */
const CLAVE_TEMA = 'sobracero.tema';

/**
 * Tema claro u oscuro.
 * Sin elección del usuario, la app sigue la preferencia del sistema (como antes).
 * Si el usuario lo cambia desde su perfil, se guarda en este navegador y se aplica
 * con el atributo data-tema en <html>, que usan los estilos de src/styles.scss.
 */
@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly documento = inject(DOCUMENT);
  private readonly consultaSistema = this.documento.defaultView?.matchMedia?.(
    '(prefers-color-scheme: dark)',
  );

  private readonly sistemaOscuro = signal(this.consultaSistema?.matches ?? false);
  private readonly elegido = signal<Tema | null>(this.leer());

  /** Tema que se está viendo ahora mismo. */
  readonly tema = computed<Tema>(
    () => this.elegido() ?? (this.sistemaOscuro() ? 'oscuro' : 'claro'),
  );
  readonly oscuro = computed(() => this.tema() === 'oscuro');

  constructor() {
    this.consultaSistema?.addEventListener('change', (e) => this.sistemaOscuro.set(e.matches));
    this.aplicar(this.elegido());
  }

  alternar(): void {
    const nuevo: Tema = this.oscuro() ? 'claro' : 'oscuro';
    this.elegido.set(nuevo);
    this.aplicar(nuevo);
    try {
      localStorage.setItem(CLAVE_TEMA, nuevo);
    } catch {
      /* almacenamiento no disponible: el cambio vale solo para esta visita */
    }
  }

  private aplicar(tema: Tema | null): void {
    const raiz = this.documento.documentElement;
    if (tema) raiz.dataset['tema'] = tema;
    else delete raiz.dataset['tema'];
  }

  private leer(): Tema | null {
    try {
      const v = localStorage.getItem(CLAVE_TEMA);
      return v === 'claro' || v === 'oscuro' ? v : null;
    } catch {
      return null;
    }
  }
}
