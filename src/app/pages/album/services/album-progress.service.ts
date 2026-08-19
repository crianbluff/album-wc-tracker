import { Injectable } from '@angular/core';

// Services
import { AlbumStoreService } from '@album-s/index';

// Interfaces
import { IProgress } from '@interfaces/album.interface';
import { CollectionKey, GroupId, ISlot } from '@models/album.models';

// Utils
import { GROUP_MAP, COUNTRIES_BY_GROUP } from '@utils/album.maps';

@Injectable({
  providedIn: 'root',
})
export class AlbumProgressService {
  constructor(private _albumStore: AlbumStoreService) {}

  buildProgress(slots: ISlot[]): IProgress {
    const total = slots.length;
    const filled = slots.filter(s => s.qty > 0).length;
    return { filled, total, percent: total === 0 ? 0 : Number(((filled / total) * 100).toFixed(1)) };
  }

  getProgressById(collectionId: CollectionKey): IProgress {
    return this.buildProgress(this._albumStore.getCollection(collectionId).slots);
  }

  getGroupProgress(groupId: GroupId): IProgress {
    const group = GROUP_MAP.get(groupId);
    if (!group) throw new Error(`Group not found: ${groupId}`);
    if (group.kind !== 'country') return this.getProgressById(groupId);
    const allSlots = (COUNTRIES_BY_GROUP.get(groupId) ?? []).flatMap(
      c => this._albumStore.album.get(c.id)?.slots ?? []
    );
    return this.buildProgress(allSlots);
  }

  getTotalProgress(): IProgress {
    return this.buildProgress(Array.from(this._albumStore.album.values()).flatMap(c => c.slots));
  }
}
