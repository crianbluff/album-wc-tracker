import { Injectable } from '@angular/core';

// Services
import { AlbumStoreService } from '@album-s/index';

// Interfaces
import { IDuplicateEntry, IDuplicateSummary, IMissingEntry, IMissingSummary } from '@interfaces/album.interface';
import { CollectionKey } from '@models/album.models';

@Injectable({
  providedIn: 'root',
})
export class AlbumStatsService {
  constructor(private _albumStore: AlbumStoreService) {}

  // DOMAIN — MISSING
  getAllMissing(): IMissingSummary {
    const entries: IMissingEntry[] = [];
    let totalMissing = 0;

    this._albumStore.album.forEach((collection, collectionId) => {
      collection.slots.forEach(slot => {
        if (slot.qty > 0) return;
        totalMissing++;
        entries.push({ collectionId: collectionId as CollectionKey, slotPos: slot.pos, type: slot.type });
      });
    });

    return { totalMissing, entries };
  }

  //  DOMAIN — DUPLICATES
  getAllDuplicates(): IDuplicateSummary {
    const entries: IDuplicateEntry[] = [];
    let totalRepeated = 0;

    this._albumStore.album.forEach((collection, collectionId) => {
      collection.slots.forEach(slot => {
        if (slot.qty <= 1) return;
        const duplicates = slot.qty - 1;
        totalRepeated += duplicates;
        entries.push({ collectionId: collectionId as CollectionKey, slotPos: slot.pos, qty: duplicates });
      });
    });

    return { totalRepeated, entries };
  }
}
