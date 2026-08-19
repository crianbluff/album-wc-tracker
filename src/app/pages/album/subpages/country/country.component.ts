import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, forkJoin } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';

import { AlbumClipboardService, AlbumViewService, IRespGeoJsonApi } from '@album-s/index';
import { GeoColorService } from '@services/geo-color.service';

import { IDataStructure, STATUS } from '@interfaces/stucture-data-api.interface';
import { ICountryConfig, ISpecialConfig } from '@interfaces/album.interface';
import { CollectionKey } from '@models/album.models';

import { FlagmojiPipe } from '@sh-pipes/flag-three-letters-code.pipe';

import { initDataWithStatusHelper } from '@utils/init-with-status.helper';

import { COUNTRY_GEOJSON_MAP, COUNTRIES, COUNTRY_NAMES_ES } from '@config/country-map.config';
import { COUNTRIES as COUNTRIES_CONFIG, GROUPS } from '@config/album.config';

import * as L from 'leaflet';

interface ICountryVM {
  countryInfo: ISpecialConfig | ICountryConfig;
  map: IDataStructure<IRespGeoJsonApi>;
}

const darkThemeMap = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

@Component({
  selector: 'country',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css'],
})
export class CountryComponent implements OnInit, OnDestroy {
  countryInfo!: ISpecialConfig | ICountryConfig;
  vm$!: Observable<ICountryVM>;

  private readonly isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  private mapContainer?: HTMLDivElement;
  private geoJsonData?: IRespGeoJsonApi;
  private map?: L.Map;
  private hoverLabel?: L.Marker;

  @ViewChild('mapCtn')
  set mapCtn(element: ElementRef<HTMLDivElement> | undefined) {
    if (!element) return;
    this.mapContainer = element.nativeElement;
    this.tryInitMap();
  }

  constructor(
    private route: ActivatedRoute,
    private _albumView: AlbumViewService,
    private _geoColor: GeoColorService,
    private _albumClipboard: AlbumClipboardService,
    private _flagmoji: FlagmojiPipe
  ) {}

  ngOnInit(): void {
    this.vm$ = this.route.paramMap.pipe(
      map(params => {
        const id = params.get('idCountry');
        if (!id) throw new Error('Country id is required');
        return id.toUpperCase() as CollectionKey;
      }),
      switchMap(idCountry => {
        const countryInfo = this._albumClipboard.getCollectionMeta(idCountry);
        const countryCode = countryInfo.id;

        this.countryInfo = countryInfo;

        // FWC -> 1 sola petición global
        if (countryCode === 'FWC') {
          return this._albumView.getAllCountriesMap().pipe(
            map((response: any) => {
              const normalizeCountry = (code: string) =>
                (
                  COUNTRY_GEOJSON_MAP[COUNTRY_GEOJSON_MAP[code] ?? code] ??
                  COUNTRY_GEOJSON_MAP[code] ??
                  code
                ).toUpperCase();

              const allowedCountries = new Set(COUNTRIES['FWC'].map(normalizeCountry));

              const features = (response.features || [])
                .map((feature: any) => ({
                  ...feature,
                  id: this.getFeatureCode(feature),
                }))
                .filter((feature: any) => allowedCountries.has(feature.id));

              return {
                countryInfo,
                map: {
                  status: STATUS.success,
                  data: {
                    type: 'FeatureCollection',
                    features,
                  },
                } as IDataStructure<IRespGeoJsonApi>,
              };
            }),

            tap(vm => {
              this.geoJsonData = vm.map.data as IRespGeoJsonApi;
              this.tryInitMap();
            })
          );
        }

        // especiales normales
        if (countryCode === 'COCA_COLA') {
          const countries = COUNTRIES[countryCode] || [];

          return forkJoin(
            countries.map(code => {
              const geoCode = COUNTRY_GEOJSON_MAP[code] ?? code;
              return this._albumView.getMapByCountryId(geoCode);
            })
          ).pipe(
            map((responses: IRespGeoJsonApi[]) => ({
              countryInfo,
              map: {
                status: STATUS.success,
                data: {
                  type: 'FeatureCollection',
                  features: responses.flatMap(geo => geo.features || []),
                },
              } as IDataStructure<IRespGeoJsonApi>,
            })),

            tap(vm => {
              this.geoJsonData = vm.map.data as IRespGeoJsonApi;
              this.tryInitMap();
            })
          );
        }

        // país individual
        const geoCode = COUNTRY_GEOJSON_MAP[countryCode] ?? countryCode;
        if (!geoCode) throw new Error(`No geojson available for ${countryCode}`);

        return initDataWithStatusHelper(this._albumView.getMapByCountryId(geoCode)).pipe(
          tap(response => {
            if (response.status === STATUS.success && response.data) {
              this.geoJsonData = response.data;
              this.tryInitMap();
            }
          }),

          map(map => ({ countryInfo, map }))
        );
      })
    );
  }

  private normalize(code: string): string {
    return String(code).toUpperCase().trim();
  }

  private normalizeName(name: string): string {
    return String(name)
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .trim();
  }

  private getFeatureCode(feature: any): string {
    return this.normalize(
      feature?.properties?.['ISO3166-1-Alpha-3'] ||
        feature?.properties?.ISO_A3 ||
        feature?.properties?.ADM0_A3 ||
        feature?.id ||
        ''
    );
  }

  private getCountryConfig(feature: any): ICountryConfig | undefined {
    const code = String(feature.id).toUpperCase();
    return COUNTRIES_CONFIG.find(c => {
      const geo = COUNTRY_GEOJSON_MAP[c.id] ?? c.id;
      return c.id === code || geo === code;
    });
  }

  private getContinentName(continent: string): string {
    const map: Record<string, string> = {
      'North America': 'Norteamérica',
      'South America': 'Sudamérica',
      'Central America': 'Centroamérica',
      Europe: 'Europa',
      Asia: 'Asia',
      Africa: 'África',
      Oceania: 'Oceanía',
    };
    return map[continent] || continent;
  }

  private tryInitMap(): void {
    console.log('geoJsonData', this.geoJsonData);
    if (!this.mapContainer || !this.geoJsonData) return;

    this.map?.remove();

    this.map = L.map(this.mapContainer, {
      worldCopyJump: true,
      zoomControl: true,
      minZoom: 1,
      maxZoom: 18,
      zoomSnap: 0.5,
      zoomDelta: 0.5,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      scrollWheelZoom: true,
    });

    L.tileLayer(darkThemeMap, {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(this.map);

    const geoLayer = L.geoJSON(this.geoJsonData as any, {
      style: (feature: any) => {
        if (!feature) return {};

        const iso = String(
          feature?.id || feature?.properties?.ISO_A3 || feature?.properties?.ADM0_A3 || ''
        ).toUpperCase();

        return this._geoColor.getStyle({
          ...feature,
          id: iso,
        });
      },
      onEachFeature: (feature, layer) => {
        const raw = String(feature?.properties?.name || feature?.properties?.ADMIN || '');
        const countryName = COUNTRY_NAMES_ES[raw.trim()] || raw;

        layer.on({
          ...(this.isDesktop
            ? {
                mouseover: (e: any) => {
                  const t = e.target;
                  t.setStyle({ weight: 2, fillOpacity: 1, color: '#fff' });
                  t.bringToFront();

                  const center = t.getBounds().getCenter();
                  this.hoverLabel?.remove();

                  this.hoverLabel = L.marker(center, {
                    interactive: false,
                    icon: L.divIcon({
                      className: 'country-hover-label',
                      html: `<div class="country-hover-name">${countryName}</div>`,
                      iconSize: [170, 30],
                      iconAnchor: [70, 15],
                    }),
                  }).addTo(this.map!);
                },

                mouseout: (e: any) => {
                  geoLayer.resetStyle(e.target);
                  this.hoverLabel?.remove();
                },
              }
            : {}),

          click: (e: any) => {
            const country = this.getCountryConfig(feature);
            const group = GROUPS.find(g => g.id === country?.groupId)?.label || country?.groupId || 'Sin grupo';
            const continent = this.getContinentName(country?.continent || '');
            const capital = country?.capital?.es || 'Sin capital';
            const flag = this._flagmoji.transform(country?.id || '');
            const title = country?.label?.es || countryName;

            const popupContent = `
              <div class="country-popup-content">
                <h3><i class="${flag}"></i> ${title}</h3>
                <div class="country-popup-row">🏙️ <b>${capital}</b></div>
                <div class="country-popup-row">🌎 <b>${continent}</b></div>
                <div class="country-popup-row">🏆 <b>${group}</b></div>
                <div class="country-popup-row">⭐ <b>${country?.id || feature.id}</b></div>
              </div>
            `;

            L.popup({ className: 'country-popup' }).setLatLng(e.latlng).setContent(popupContent).openOn(this.map!);
          },
        });
      },
    }).addTo(this.map);

    const bounds = geoLayer.getBounds();
    bounds.isValid() ? this.map.fitBounds(bounds, { padding: [30, 30], maxZoom: 9 }) : this.map.setView([20, 0], 3);
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
