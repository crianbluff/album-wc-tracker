import { Routes } from '@angular/router';

// Album
import { AlbumComponent } from '@album/album.component';

// Subpages
import { AllComponent } from '@album-sp/all/all.component';
import { NeedComponent } from '@album-sp/need/need.component';
import { DuplicatesComponent } from '@album-sp/duplicates/duplicates.component';
import { CountryComponent } from '@album-sp/country/country.component';
import { QRComponent } from '@album-sp/qr/qr.component';
import { WorldComponent } from '@album-sp/world/world.component';

export const albumRoutes: Routes = [
  {
    path: '',
    component: AlbumComponent,
    children: [
      {
        path: 'all',
        component: AllComponent,
      },

      {
        path: 'need',
        component: NeedComponent,
      },

      {
        path: 'duplicates',
        component: DuplicatesComponent,
      },

      {
        path: 'share-qr',
        component: QRComponent,
      },

      {
        path: 'world',
        component: WorldComponent,
      },

      {
        path: 'country/:idCountry',
        component: CountryComponent,
      },

      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'all',
      },

      {
        path: '**',
        redirectTo: 'all',
      },
    ],
  },
];
