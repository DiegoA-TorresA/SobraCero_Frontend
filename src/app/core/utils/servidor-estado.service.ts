import { Injectable, inject, signal } from '@angular/core';
import { API_URL } from '@core/config/api.config';

/**
 * Estado de la conexión con el backend.
 * - comprobando: primera consulta en curso (todavía no se muestra nada).
 * - despertando: el servidor tarda; en Render (plan gratis) se duerme cuando nadie lo usa.
 * - listo: respondió.
 * - sin-conexion: no respondió tras varios intentos.
 */
export type EstadoServidor = 'comprobando' | 'despertando' | 'listo' | 'sin-conexion';

/** Si la primera respuesta tarda más que esto, se avisa que el servidor está despertando. */
const ESPERA_ANTES_DE_AVISAR_MS = 1500;
/** Tiempo máximo total intentando conectar antes de mostrar el error. */
const TIEMPO_MAXIMO_MS = 120_000;
/** Pausa entre reintentos cuando la red falla de inmediato. */
const PAUSA_REINTENTO_MS = 4000;

/**
 * Al abrir la app consulta /actuator/health para despertar el backend lo antes posible
 * y así el usuario no cree que la página no funciona.
 */
@Injectable({ providedIn: 'root' })
export class ServidorEstadoService {
  private readonly api = inject(API_URL);

  readonly estado = signal<EstadoServidor>('comprobando');
  /** Segundos esperando (se muestran en el aviso). */
  readonly segundos = signal(0);
  /** true si en algún momento hubo que esperar: así el aviso puede decir "¡Listo!" antes de irse. */
  readonly huboEspera = signal(false);

  private enCurso = false;

  despertar(): void {
    if (this.enCurso) return;
    this.enCurso = true;
    this.estado.set('comprobando');
    this.segundos.set(0);

    const inicio = Date.now();
    const aviso = setTimeout(() => {
      if (this.estado() === 'comprobando') {
        this.estado.set('despertando');
        this.huboEspera.set(true);
      }
    }, ESPERA_ANTES_DE_AVISAR_MS);
    const reloj = setInterval(
      () => this.segundos.set(Math.floor((Date.now() - inicio) / 1000)),
      1000,
    );

    const terminar = (estado: EstadoServidor) => {
      clearTimeout(aviso);
      clearInterval(reloj);
      this.enCurso = false;
      this.estado.set(estado);
    };

    const intentar = async (): Promise<void> => {
      const restante = TIEMPO_MAXIMO_MS - (Date.now() - inicio);
      if (restante <= 0) return terminar('sin-conexion');
      try {
        // no-cors: solo interesa saber si el servidor contesta, no leer la respuesta.
        await fetch(`${this.api}/actuator/health`, {
          mode: 'no-cors',
          cache: 'no-store',
          signal: AbortSignal.timeout(restante),
        });
        terminar('listo');
      } catch {
        if (Date.now() - inicio >= TIEMPO_MAXIMO_MS) return terminar('sin-conexion');
        setTimeout(intentar, PAUSA_REINTENTO_MS);
      }
    };
    void intentar();
  }
}
