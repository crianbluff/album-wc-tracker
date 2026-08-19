import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: 'album',
    loadChildren: () => import('@album/album.module').then(m => m.AlbumModule),
  },

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'album',
  },

  {
    path: '**',
    redirectTo: 'album',
  },
];
