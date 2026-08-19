import { NgModule } from '@angular/core';

// Modules
import { SharedModule } from '@sh/shared.module';
import { AlbumRoutingModule } from '@album/album.routing.module';

// Components
import { AlbumComponent } from '@album/album.component';
import { CountryDetailsComponent } from '@album-c/country-details/country-details.component';
import { GroupDetailsComponent } from '@album-c/group-details/group-details.component';
import { ProgressBadgeComponent } from '@album-c/progress-badge/progress-badge.component';
import { SlotBtnComponent } from '@album-c/slot-btn/slot-btn.component';
import { SlotGridComponent } from '@album-c/slot-grid/slot-grid.component';

// Subpages
import { NeedComponent } from '@album-sp/need/need.component';
import { DuplicatesComponent } from '@album-sp/duplicates/duplicates.component';
import { AllComponent } from '@album-sp/all/all.component';
import { CountryComponent } from '@album-sp/country/country.component';
import { QRComponent } from '@album-sp/qr/qr.component';

// Pipes
import { FlagmojiPipe } from '@sh-pipes/flag-three-letters-code.pipe';
import { WorldComponent } from '@album-sp/world/world.component';

const COMPONENTS = [
  AlbumComponent,
  CountryDetailsComponent,
  GroupDetailsComponent,
  ProgressBadgeComponent,
  SlotBtnComponent,
  SlotGridComponent,
  AllComponent,
  NeedComponent,
  DuplicatesComponent,
  CountryComponent,
  QRComponent,
  WorldComponent,
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [SharedModule, AlbumRoutingModule],
  providers: [FlagmojiPipe],
})
export class AlbumModule {}
