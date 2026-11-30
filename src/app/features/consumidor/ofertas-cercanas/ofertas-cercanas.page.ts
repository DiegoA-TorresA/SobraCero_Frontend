import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { OfertasApiService } from '@core/api';
import { CATEGORIAS_OFERTA, OfertaVista } from '@core/models';
import { aDate } from '@core/utils/fechas';
import { Coordenadas, obtenerUbicacion } from '@core/utils/geolocalizacion';
import { EmptyStateComponent } from '@shared/ui/empty-state.component';
import { PageHeaderComponent } from '@shared/ui/page-header.component';
import { SpinnerComponent } from '@shared/ui/spinner.component';
import { GuiaConsumidorComponent } from '../components/guia-consumidor.component';
import { MapaOfertasComponent } from '../components/mapa-ofertas.component';
import { TarjetaOfertaComponent } from '../components/tarjeta-oferta.component';
import { TPipe } from '@shared/pipes/t.pipe';

type FranjaRecojo = 'todas' | 'tarde' | 'noche';
type OrdenOfertas = 'distancia' | 'precio' | 'descuento' | 'cierre';

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * PARTE 3 · US06 + US07 — Ofertas cercanas en mapa y lista.
 * El radio se consulta al backend (GET /api/ofertas/cercanas); búsqueda, categoría,
 * descuento, horario y ordenamiento se aplican en tiempo real aquí.
 */
@Component({
  selector: 'app-ofertas-cercanas-page',
  imports: [
    TPipe,
    FormsModule,
    PageHeaderComponent,
    SpinnerComponent,
    EmptyStateComponent,
    GuiaConsumidorComponent,
    MapaOfertasComponent,
    TarjetaOfertaComponent,
  ],
  templateUrl: './ofertas-cercanas.page.html',
  styleUrl: './ofertas-cercanas.page.scss',
})
export class OfertasCercanasPage implements OnInit {
  private readonly api = inject(OfertasApiService);

  protected readonly categorias = CATEGORIAS_OFERTA;
  protected readonly radios = [0.5, 1, 2, 5, 10];
  protected readonly descuentos = [0, 30, 50, 70];

  protected readonly ubicacion = signal<Coordenadas | null>(null);
  protected readonly aproximada = signal(false);
  protected readonly radioKm = signal(1);
  protected readonly busqueda = signal('');
  protected readonly categoria = signal('');
  protected readonly descuentoMin = signal(0);
  protected readonly franja = signal<FranjaRecojo>('todas');
  protected readonly orden = signal<OrdenOfertas>('distancia');
  protected readonly vista = signal<'lista' | 'mapa'>('lista');
  protected readonly seleccionada = signal<number | null>(null);

  /** Se vuelve a pedir al backend cuando cambian la ubicación o el radio. */
  protected readonly ofertas = rxResource({
    params: () => {
      const u = this.ubicacion();
      return u ? { lat: u.lat, lng: u.lng, radioKm: this.radioKm() } : undefined;
    },
    stream: ({ params }) => this.api.cercanas(params),
  });

  protected readonly filtradas = computed<OfertaVista[]>(() => {
    const lista = this.ofertas.value() ?? [];
    const termino = normalizarTexto(this.busqueda().trim());
    const cat = this.categoria();
    const min = this.descuentoMin();
    const franja = this.franja();
    const criterio = this.orden();

    const resultado = lista.filter((o) => {
      if (termino) {
        const campos = `${o.titulo} ${o.comercioNombre} ${o.categoria} ${o.descripcion ?? ''}`;
        if (!normalizarTexto(campos).includes(termino)) return false;
      }
      if (cat && o.categoria !== cat) return false;
      const desc = (1 - o.precioDescuento / o.precioOriginal) * 100;
      if (desc < min) return false;
      if (franja !== 'todas') {
        const hora = aDate(o.recojoHasta).getHours();
        if (franja === 'tarde' && hora >= 18) return false;
        if (franja === 'noche' && hora < 18) return false;
      }
      return true;
    });

    return [...resultado].sort((a, b) => {
      switch (criterio) {
        case 'precio':
          return a.precioDescuento - b.precioDescuento;
        case 'descuento': {
          const descA = 1 - a.precioDescuento / a.precioOriginal;
          const descB = 1 - b.precioDescuento / b.precioOriginal;
          return descB - descA;
        }
        case 'cierre':
          return aDate(a.recojoHasta).getTime() - aDate(b.recojoHasta).getTime();
        default:
          return a.distanciaKm - b.distanciaKm;
      }
    });
  });

  protected readonly hayFiltros = computed(
    () =>
      !!this.busqueda().trim() ||
      !!this.categoria() ||
      this.descuentoMin() > 0 ||
      this.franja() !== 'todas' ||
      this.orden() !== 'distancia',
  );

  async ngOnInit(): Promise<void> {
    const u = await obtenerUbicacion();
    this.aproximada.set(u.aproximada);
    this.ubicacion.set({ lat: u.lat, lng: u.lng });
  }

  ampliarRadio(): void {
    const siguiente = this.radios.find((r) => r > this.radioKm());
    if (siguiente) this.radioKm.set(siguiente);
  }

  limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoria.set('');
    this.descuentoMin.set(0);
    this.franja.set('todas');
    this.orden.set('distancia');
  }

  elegirEnMapa(id: number): void {
    this.seleccionada.set(id);
    this.vista.set('lista');
    queueMicrotask(() =>
      document
        .getElementById(`oferta-${id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
    );
  }

  etiquetaRadio(r: number): string {
    return r < 1 ? `${r * 1000} m` : `${r} km`;
  }
}
