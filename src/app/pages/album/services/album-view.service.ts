import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@env/environment';
import { Observable, shareReplay } from 'rxjs';

// Services
import { AlbumStoreService, AlbumProgressService } from '@album-s/index';

// Interfaces
import { ICountryView, IGroupView } from '@interfaces/album.interface';
import { CollectionKey, GroupId } from '@models/album.models';

// Config
import { GROUPS } from '@config/album.config';

// Utils
import { COUNTRIES_BY_GROUP } from '@utils/album.maps';
import { COUNTRIES, COUNTRY_GEOJSON_MAP } from '@config/country-map.config';

export interface IRespGeoJsonApi {
  type: string;
  features: Feature[];
}

export interface Feature {
  type: string;
  id: string;
  properties: Properties;
  geometry: Geometry;
}

export interface Geometry {
  type: string;
  coordinates: Array<Array<number[]>>;
}

export interface Properties {
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class AlbumViewService {
  private endpointMapsGeo: string = `${environment.endpointBaseCountryMap}/johan/world.geo.json/master/countries`;
  private endpointMapsGeoAllCountries: string = `${environment.endpointBaseCountryMap}/datasets/geo-countries/master/data/countries.geojson`;

  constructor(
    private http: HttpClient,
    private _albumStore: AlbumStoreService,
    private _albumProgress: AlbumProgressService
  ) {}

  // VIEW MODELS
  getGroupViews(): IGroupView[] {
    return [...GROUPS]
      .sort((a, b) => {
        if (a.kind === 'fwc') return -1;
        if (b.kind === 'fwc') return 1;
        if (a.kind === 'coca_cola') return 1;
        if (b.kind === 'coca_cola') return -1;
        return 0;
      })
      .map(group => {
        if (group.kind !== 'country') {
          const collection = this._albumStore.getCollection(group.id as CollectionKey);
          return {
            id: group.id,
            label: group.label,
            kind: group.kind,
            progress: this._albumProgress.buildProgress(collection.slots),
            slots: collection.slots,
          } as IGroupView;
        }

        const countryViews: ICountryView[] = (COUNTRIES_BY_GROUP.get(group.id as GroupId) ?? []).map(country => {
          const collection = this._albumStore.getCollection(country.id);
          return {
            id: country.id,
            name: country.label.es,
            emoji: country.emoji,
            progress: this._albumProgress.buildProgress(collection.slots),
            slots: collection.slots,
          };
        });

        return {
          id: group.id,
          label: group.label,
          kind: group.kind,
          progress: this._albumProgress.getGroupProgress(group.id as GroupId),
          countries: countryViews,
        } as IGroupView;
      });
  }

  getMissingGroupViews(): IGroupView[] {
    return this.getGroupViews()
      .map(group => {
        if (group.kind !== 'country') {
          const missingSlots = group.slots?.filter(s => s.qty === 0) ?? [];
          if (!missingSlots.length) return null;
          return { ...group, slots: missingSlots };
        }

        const countries = group.countries
          ?.map(country => {
            const missingSlots = country.slots.filter(s => s.qty === 0);
            if (!missingSlots.length) return null;
            return { ...country, slots: missingSlots };
          })
          .filter(Boolean) as ICountryView[];

        if (!countries?.length) return null;
        return { ...group, countries };
      })
      .filter(Boolean) as IGroupView[];
  }

  getDuplicatesGroupViews(): IGroupView[] {
    return this.getGroupViews()
      .map(group => {
        if (group.kind !== 'country') {
          const duplicateSlots = group.slots?.filter(s => s.qty > 1) ?? [];
          if (!duplicateSlots.length) return null;
          return { ...group, slots: duplicateSlots };
        }

        const countries = group.countries
          ?.map(country => {
            const duplicateSlots = country.slots.filter(s => s.qty > 1);
            if (!duplicateSlots.length) return null;
            return { ...country, slots: duplicateSlots };
          })
          .filter(Boolean) as ICountryView[];

        if (!countries?.length) return null;
        return { ...group, countries };
      })
      .filter(Boolean) as IGroupView[];
  }

  getMapByCountryId(countryId: string): Observable<IRespGeoJsonApi> {
    return this.http.get<IRespGeoJsonApi>(`${this.endpointMapsGeo}/${countryId}.geo.json`);
  }

  private allCountriesCache$?: Observable<IRespGeoJsonApi>;

  getAllCountriesMap(): Observable<IRespGeoJsonApi> {
    if (!this.allCountriesCache$) {
      this.allCountriesCache$ = this.http
        .get<IRespGeoJsonApi>(this.endpointMapsGeoAllCountries)
        .pipe(shareReplay(1));
    }
    return this.allCountriesCache$;
  }
}
