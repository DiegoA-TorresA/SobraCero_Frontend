import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LandingFooterComponent } from '../components/landing-footer.component';
import { LandingHeaderComponent } from '../components/landing-header.component';

/**
 * Página pública de Términos y Condiciones de Servicio y Compromiso Ético.
 * Redactada según principios del Código de Ética ACM/IEEE, Código de Ética del CIP
 * y normativa peruana vigente (Ley N.° 30498 y Ley N.° 29733).
 */
@Component({
  selector: 'app-terminos-page',
  imports: [RouterLink, LandingHeaderComponent, LandingFooterComponent],
  template: `
    <app-landing-header />
    <main class="legal" aria-labelledby="legal-titulo">
      <div class="contenedor legal__contenido">
        <p class="legal__eyebrow">Marco legal y compromiso ético</p>
        <h1 id="legal-titulo">Términos y Condiciones de Servicio</h1>
        <p class="legal__actualizacion">
          Última actualización: noviembre de 2026 · Plataforma SobraCero (Lima Metropolitana, Perú)
        </p>

        <section class="legal__seccion">
          <h2>1. Propósito de la plataforma y alcance</h2>
          <p>
            SobraCero es una plataforma web orientada a reducir el desperdicio de alimentos en Lima
            Metropolitana mediante un canal dual: permite a comercios validados vender excedentes
            aptos para consumo con descuento y, si no se reservan dentro de la ventana establecida,
            derivarlos automáticamente a organizaciones sociales verificadas.
          </p>
        </section>

        <section class="legal__seccion">
          <h2>2. Responsabilidad de los usuarios y seguridad alimentaria</h2>
          <ul>
            <li>
              <strong>Comercios:</strong> garantizan que todo alimento publicado se encuentra en
              buen estado, apto para el consumo humano y con información veraz sobre cantidad,
              precio original, precio con descuento y fecha exacta de vencimiento.
            </li>
            <li>
              <strong>Consumidores:</strong> se comprometen a recoger las reservas confirmadas
              dentro de la ventana horaria indicada presentando su código único de reserva.
            </li>
            <li>
              <strong>Organizaciones sociales:</strong> validan su identidad institucional y
              confirman la recepción efectiva de las donaciones mediante el código de recojo, en
              concordancia con la <strong>Ley N.° 30498</strong> (Ley que promueve la donación de
              alimentos y facilita el transporte de donaciones).
            </li>
          </ul>
        </section>

        <section class="legal__seccion">
          <h2>3. Compromiso ético profesional (ACM/IEEE y CIP)</h2>
          <p>
            El diseño, desarrollo y operación de SobraCero se rigen por los principios del
            <strong>Código de Ética y Práctica Profesional de Ingeniería de Software ACM/IEEE</strong>
            y del <strong>Código de Ética del Colegio de Ingenieros del Perú (CIP)</strong>:
          </p>
          <ul>
            <li>
              <strong>Interés público y sostenibilidad:</strong> priorizar el bienestar social, la
              inocuidad alimentaria y la reducción verificable de desperdicios y emisiones de CO₂.
            </li>
            <li>
              <strong>Transparencia e integridad:</strong> mostrar información exacta y sin engaños
              (sin paquetes ocultos sin descripción), métricas reales y trazabilidad auditable de
              cada transacción y donación.
            </li>
            <li>
              <strong>Calidad, accesibilidad e inclusión:</strong> diseñar interfaces accesibles
              (estándares ARIA) y comprensibles para todos los segmentos de usuarios.
            </li>
          </ul>
        </section>

        <section class="legal__seccion">
          <h2>4. Protección de datos personales y seguridad</h2>
          <p>
            Los datos personales proporcionados durante el registro y uso de la plataforma son
            tratados conforme a la <strong>Ley N.° 29733</strong> (Ley de Protección de Datos
            Personales del Perú). El acceso se protege mediante contraseñas cifradas y tokens JWT,
            aplicando control de acceso por roles y evitando compartir información personal con
            terceros sin autorización.
          </p>
        </section>

        <section class="legal__seccion">
          <h2>5. Pagos simulados y carácter académico</h2>
          <p>
            La pasarela de pagos integrada en el entorno actual opera en modo de demostración
            académica y no realiza cargos financieros reales. Al utilizar SobraCero, el usuario
            declara conocer estas condiciones y hacer un uso responsable de la plataforma.
          </p>
        </section>

        <div class="legal__acciones">
          <a class="btn btn--primario" routerLink="/">Volver al inicio</a>
          <a class="btn btn--secundario" routerLink="/autenticacion/registro">Crear cuenta</a>
        </div>
      </div>
    </main>
    <app-landing-footer />
  `,
  styles: `
    .legal {
      padding: 3rem 0 4.5rem;
      background: var(--fondo);
    }
    .legal__contenido {
      max-width: 800px;
    }
    .legal__eyebrow {
      display: inline-block;
      margin: 0 0 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      background: var(--eyebrow-bg);
      color: var(--verde-oscuro);
      font-weight: 600;
      font-size: 0.875rem;
    }
    h1 {
      margin: 0;
      font-size: clamp(1.75rem, 4vw, 2.5rem);
      font-weight: 800;
      color: var(--texto);
    }
    .legal__actualizacion {
      margin: 0.5rem 0 2rem;
      font-size: 0.875rem;
      color: var(--texto-suave);
    }
    .legal__seccion {
      margin-bottom: 1.5rem;
      padding: 1.25rem 1.5rem;
      border-radius: var(--radio-lg);
      background: var(--superficie);
      border: 1px solid var(--borde);
    }
    h2 {
      margin: 0 0 0.625rem;
      font-size: 1.125rem;
      color: var(--verde-oscuro);
    }
    p,
    li {
      color: var(--texto);
      line-height: 1.65;
    }
    ul {
      margin: 0.5rem 0 0;
      padding-left: 1.25rem;
      display: grid;
      gap: 0.5rem;
    }
    .legal__acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 2rem;
    }
  `,
})
export class TerminosPage {}
