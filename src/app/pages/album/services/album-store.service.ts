import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '@env/environment';

// Interfaces
import { ICountryConfig } from '@interfaces/album.interface';
import { Album, CollectionKey, ICollection, ISlot, ITradePayload, SlotType } from '@models/album.models';

// Config
import { COCACOLA, COUNTRIES, FWC } from '@config/album.config';

// Libraries
import * as pako from 'pako';

@Injectable({
  providedIn: 'root',
})
export class AlbumStoreService {
  readonly COLLECTION_INDEX: string[] = [
    'FWC',
    'MEX',
    'RSA',
    'KOR',
    'CZE',
    'CAN',
    'BIH',
    'QAT',
    'SUI',
    'BRA',
    'MAR',
    'HAI',
    'SCO',
    'USA',
    'PAR',
    'AUS',
    'TUR',
    'GER',
    'CUW',
    'CIV',
    'ECU',
    'NED',
    'JPN',
    'SWE',
    'TUN',
    'BEL',
    'EGY',
    'IRN',
    'NZL',
    'ESP',
    'CPV',
    'KSA',
    'URU',
    'FRA',
    'SEN',
    'IRQ',
    'NOR',
    'ARG',
    'ALG',
    'AUT',
    'JOR',
    'POR',
    'COD',
    'UZB',
    'COL',
    'ENG',
    'CRO',
    'GHA',
    'PAN',
    'COCA_COLA',
  ];

  constructor(private http: HttpClient) {}

  private readonly keyAlbum: string = environment.STORAGE_KEY_ALBUM;
  private readonly albumSubject = new BehaviorSubject<Album>(this.loadAlbum());
  readonly album$ = this.albumSubject.asObservable();

  get album(): Album {
    return this.albumSubject.value;
  }

  private loadAlbum(): Album {
    try {
      const raw = localStorage.getItem(this.keyAlbum);
      if (raw) return this.deserialize(raw);
    } catch {
      console.warn('Error leyendo localStorage, iniciando álbum vacío');
    }
    return this.createInitialAlbum();
  }

  private serialize(album: Album): string {
    const obj: Record<string, { qty: number }[]> = {};
    album.forEach((collection, key) => (obj[key] = collection.slots.map(s => ({ qty: s.qty }))));
    return JSON.stringify(obj);
  }

  private deserialize(raw: string): Album {
    const saved: Record<string, { qty: number }[]> = JSON.parse(raw);
    const base = this.createInitialAlbum();

    base.forEach((collection, key) => {
      const savedSlots = saved[key];
      if (!savedSlots) return;
      const updatedSlots = collection.slots.map((slot, i) => ({ ...slot, qty: savedSlots[i]?.qty ?? 0 }));
      base.set(key, { ...collection, slots: updatedSlots });
    });

    return base;
  }

  private saveAlbum(album: Album): void {
    try {
      localStorage.setItem(this.keyAlbum, this.serialize(album));
    } catch {
      console.warn('Error guardando en localStorage');
    }
  }

  // INIT
  private createInitialAlbum(): Album {
    const album: Album = new Map();

    COUNTRIES.forEach(country => {
      album.set(country.id, {
        id: country.id,
        kind: 'country',
        groupId: country.groupId,
        slots: this.buildCountrySlots(country),
      });
    });

    [...COCACOLA, ...FWC].forEach(collection => {
      album.set(collection.id, {
        id: collection.id,
        kind: collection.id === 'FWC' ? 'fwc' : 'coca_cola',
        groupId: collection.groupId,
        slots: collection.slots.map((slot, i) => ({
          ...slot,
          id: `${collection.id}-${i + 1}`,
          type: 'special',
          qty: 0,
        })),
      });
    });
    return album;
  }

  private buildCountrySlots(country: ICountryConfig): ISlot[] {
    // si tiene slots en config → úsalos ordenados por pos
    if (country.slots?.length) {
      return [...country.slots]
        .sort((a, b) => a.pos - b.pos)
        .map((slot, i) => ({ ...slot, id: `${country.id}-${i + 1}`, qty: 0 }));
    }

    const type: Record<number, SlotType> = {
      1: 'logo',
      2: 'goalkeeper',
      3: 'goalkeeper',
      4: 'defenser',
      5: 'defenser',
      6: 'defenser',
      7: 'defenser',
      8: 'defenser',
      9: 'defenser',
      10: 'midfielder',
      11: 'midfielder',
      12: 'midfielder',
      13: 'team',
      14: 'midfielder',
      15: 'captain',
      16: 'midfielder',
      17: 'forward',
      18: 'forward',
      19: 'forward',
      20: 'legend',
    };

    return Array.from({ length: 20 }, (_, i) => ({
      id: `${country.id}-${i + 1}`,
      pos: i + 1,
      label: (i + 1).toString().padStart(2, '0'),
      type: type[i + 1] as SlotType,
      qty: 0,
    }));
  }

  private getSlot(collection: ICollection, pos: number): ISlot {
    const slot = collection.slots.find(s => s.pos === pos);
    if (!slot) throw new Error(`Slot pos ${pos} not found in ${collection.id}`);
    return slot;
  }

  private updateAlbum(collectionId: CollectionKey, updatedCollection: ICollection): void {
    const newAlbum: Album = new Map(this.album);
    newAlbum.set(collectionId, updatedCollection);
    this.saveAlbum(newAlbum);
    this.albumSubject.next(newAlbum);
  }

  getCollection(collectionId: CollectionKey): ICollection {
    const collection = this.album.get(collectionId);
    if (!collection) throw new Error(`Collection not found: ${collectionId}`);
    return collection;
  }

  // DOMAIN — STICKERS
  addSticker(collectionId: CollectionKey, pos: number, qty: number = 1): void {
    const collection = this.getCollection(collectionId);
    this.getSlot(collection, pos);
    const updatedSlots = collection.slots.map(s => (s.pos === pos ? { ...s, qty: s.qty + qty } : s));
    this.updateAlbum(collectionId, { ...collection, slots: updatedSlots });
  }

  removeSticker(collectionId: CollectionKey, pos: number, qty: number = 1): void {
    const collection = this.getCollection(collectionId);
    this.getSlot(collection, pos);
    const updatedSlots = collection.slots.map(s => (s.pos === pos ? { ...s, qty: Math.max(s.qty - qty, 0) } : s));
    this.updateAlbum(collectionId, { ...collection, slots: updatedSlots });
  }

  setSticker(collectionId: CollectionKey, pos: number, qty: number): void {
    const collection = this.getCollection(collectionId);
    this.getSlot(collection, pos);
    const updatedSlots = collection.slots.map(s => (s.pos === pos ? { ...s, qty: Math.max(qty, 0) } : s));
    this.updateAlbum(collectionId, { ...collection, slots: updatedSlots });
  }

  getQRData(): string {
    const r: Record<number, number[]> = {};
    const m: Record<number, number[]> = {};

    this.album.forEach((collection, collectionId) => {
      const idx = this.COLLECTION_INDEX.indexOf(collectionId as string);
      if (idx === -1) return;

      const repeated = collection.slots.filter(s => s.qty > 1).map(s => s.pos);
      const missing = collection.slots.filter(s => s.qty === 0).map(s => s.pos);

      if (repeated.length) r[idx] = repeated;
      if (missing.length) m[idx] = missing;
    });

    const json = JSON.stringify({ r, m });
    const compressed = pako.deflate(json);
    const base64 = btoa(String.fromCharCode(...compressed));

    console.log('QR data length after compression:', base64.length);
    return base64;
  }

  decodeQRData(base64: string): { r: Record<number, number[]>; m: Record<number, number[]> } {
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    const json = pako.inflate(bytes, { to: 'string' });
    return JSON.parse(json);
  }

  applyTrade(payload: ITradePayload): void {
    // agrego los que el otro me da
    Object.entries(payload.receive).forEach(([idxStr, positions]) => {
      const collectionId = this.COLLECTION_INDEX[+idxStr];
      if (!collectionId) return;
      positions.forEach(pos => this.addSticker(collectionId as CollectionKey, pos));
    });

    // resto los que yo di
    Object.entries(payload.give).forEach(([idxStr, positions]) => {
      const collectionId = this.COLLECTION_INDEX[+idxStr];
      if (!collectionId) return;
      positions.forEach(pos => this.removeSticker(collectionId as CollectionKey, pos));
    });
  }

  getTradeQRData(payload: ITradePayload): string {
    // marca como QR de intercambio con prefijo 't'
    const json = JSON.stringify({ t: payload });
    const compressed = pako.deflate(json);
    return btoa(String.fromCharCode(...compressed));
  }

  // RESET
  clearAlbum(): void {
    localStorage.removeItem(this.keyAlbum);
    this.albumSubject.next(this.createInitialAlbum());
  }
}

// hasSticker(collectionId: CollectionKey, pos: number): boolean {
//   return this.getSlot(this.getCollection(collectionId), pos).qty > 0;
// }

// UTILS
// getSlots(collectionId: CollectionKey): ISlot[] {
//   return this.getCollection(collectionId).slots;
// }
