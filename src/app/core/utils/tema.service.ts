import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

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

  private elegido: Tema | null = this.leer();
  private readonly temaActual = new BehaviorSubject<Tema>(this.calcular());

  /** Tema actual como Observable (RxJS), para quien quiera suscribirse. */
  readonly tema$: Observable<Tema> = this.temaActual.asObservable();
  readonly oscuro$: Observable<boolean> = this.tema$.pipe(map((t) => t === 'oscuro'));

  constructor() {
    this.consultaSistema?.addEventListener('change', () => this.temaActual.next(this.calcular()));
    this.aplicar(this.elegido);
  }

  /** Tema que se está viendo ahora mismo. */
  tema(): Tema {
    return this.temaActual.value;
  }

  oscuro(): boolean {
    return this.tema() === 'oscuro';
  }

  alternar(): void {
    const nuevo: Tema = this.oscuro() ? 'claro' : 'oscuro';
    this.elegido = nuevo;
    this.aplicar(nuevo);
    this.temaActual.next(nuevo);
    try {
      localStorage.setItem(CLAVE_TEMA, nuevo);
    } catch {
      /* almacenamiento no disponible: el cambio vale solo para esta visita */
    }
  }

  private calcular(): Tema {
    return this.elegido ?? (this.consultaSistema?.matches ? 'oscuro' : 'claro');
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
