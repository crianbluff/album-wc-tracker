import { Injectable } from '@angular/core';
import { Feature } from 'geojson';
import { PathOptions } from 'leaflet';

import { COUNTRIES_PALETTE, COUNTRY_GEOJSON_MAP } from '@config/country-map.config';

@Injectable({
  providedIn: 'root',
})
export class GeoColorService {
  // =========================
  // RESOLVER CÓDIGO FINAL
  // =========================
  private resolveCode(feature: Feature): string {
    const f = feature as any;

    const raw =
      f?.id ||
      f?.properties?.['ISO3166-1-Alpha-3'] ||
      f?.properties?.ISO_A3 ||
      f?.properties?.ADM0_A3 ||
      f?.properties?.ISO3 ||
      f?.properties?.name ||
      '';

    const normalized = String(raw).toUpperCase().trim();

    // alias mapping (ENG/SCO → GBR etc)
    return COUNTRY_GEOJSON_MAP[normalized] ?? normalized;
  }

  // =========================
  // COLOR BASE
  // =========================
  getFillColor(code: string): string {
    return COUNTRIES_PALETTE[code] ?? COUNTRIES_PALETTE['DEFAULT'] ?? '#1a1a1a';
  }

  // =========================
  // ESTILO LEAFLET
  // =========================
  getStyle(feature: Feature): PathOptions {
    const code = this.resolveCode(feature);

    const highlight = ['MEX', 'USA', 'CAN'];

    return {
      color: highlight.includes(code) ? '#05d086e1' : '#ffffffcc',
      weight: highlight.includes(code) ? 1.5 : 1,
      fillColor: this.getFillColor(code),
      fillOpacity: 0.55,
      stroke: true,
      interactive: true,
    };
  }
}
