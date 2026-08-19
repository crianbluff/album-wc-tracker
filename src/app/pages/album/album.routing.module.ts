import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

// Routes
import { albumRoutes } from '@album/album.routes';

@NgModule({
  imports: [RouterModule.forChild(albumRoutes)],
  exports: [RouterModule],
})
export class AlbumRoutingModule {}
