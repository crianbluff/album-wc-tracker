import { Injectable } from '@angular/core';

// Services
import { AlbumStoreService } from '@album-s/index';

// Interfaces
import { ICountryConfig, ISpecialConfig } from '@interfaces/album.interface';
import { CollectionKey, CountryId, ICollection, ISlot, SlotType, SpecialGroupId } from '@models/album.models';

// Utils
import { COCA_MAP, COUNTRY_MAP, FWC_MAP } from '@utils/album.maps';

@Injectable({
  providedIn: 'root',
})
export class AlbumClipboardService {
  constructor(private _albumStore: AlbumStoreService) {}

  // HELPERS
  getCollectionMeta(collectionId: CollectionKey): ISpecialConfig | ICountryConfig {
    const meta =
      COUNTRY_MAP.get(collectionId as CountryId) ??
      FWC_MAP.get(collectionId as SpecialGroupId) ??
      COCA_MAP.get(collectionId as SpecialGroupId);
    if (!meta) throw new Error(`Collection meta not found for: ${collectionId}`);
    return meta;
  }

  private toSuperscript(value: number): string {
    const superscriptMap: Record<string, string> = {
      '0': '⁰',
      '1': '¹',
      '2': '²',
      '3': '³',
      '4': '⁴',
      '5': '⁵',
      '6': '⁶',
      '7': '⁷',
      '8': '⁸',
      '9': '⁹',
    };
    return value
      .toString()
      .split('')
      .map(digit => superscriptMap[digit])
      .join('');
  }

  private buildGroupedLines(
    collection: ICollection,
    collectionId: CollectionKey,
    filter: (slot: ISlot) => boolean,
    formatLabel: (slot: ISlot) => string
  ): { groupId: string; line: string } | null {
    const filteredSlots = collection.slots.filter(filter);
    if (!filteredSlots.length) return null;

    const meta = this.getCollectionMeta(collectionId);
    if (!meta) return null;

    const { emoji, label } = meta;
    const labels = filteredSlots.map(formatLabel).join(', ');

    return {
      groupId: collection.groupId,
      line: `${emoji} <b>${label.es.toUpperCase()}${collectionId !== 'COCA_COLA' && collectionId !== 'FWC' ? `(${collectionId})` : ''}:</b> ${labels}`,
    };
  }

  private renderGroupedLines(items: { groupId: string; line: string }[]): string {
    const groupOrder = ['FWC', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'COCA_COLA'];

    const groupedMap = new Map<string, string[]>();

    items.forEach(({ groupId, line }) => {
      const lines = groupedMap.get(groupId) ?? [];
      lines.push(line);
      groupedMap.set(groupId, lines);
    });

    const groupLabels: Record<string, string> = {
      FWC: '----- 🇫🇼🇨 ----- ',
      COCA_COLA: '----- 🇨 🇴 🇨 🇦  🇨 🇴 🇱 🇦 -----',
      A: '----- 🇦 -----',
      B: '----- 🇧 -----',
      C: '----- 🇨 -----',
      D: '----- 🇩 -----',
      E: '----- 🇪 -----',
      F: '----- 🇫 -----',
      G: '----- 🇬 -----',
      H: '----- 🇭 -----',
      I: '----- 🇮 -----',
      J: '----- 🇯 -----',
      K: '----- 🇰 -----',
      L: '----- 🇱 -----',
    };

    return groupOrder
      .filter(group => groupedMap.has(group))
      .map(group => `${groupLabels[group]}\n${groupedMap.get(group)!.join('\n')}`)
      .join('\n\n');
  }

  private buildGroupedSummary({
    filter,
    formatLabel,
    emoji,
    title,
  }: {
    filter: (slot: ISlot) => boolean;
    formatLabel: (slot: ISlot) => string;
    emoji: string;
    title: string;
  }): string {
    const items: { groupId: string; line: string }[] = [];
    let total = 0;

    this._albumStore.album.forEach((collection, collectionId) => {
      const filteredSlots = collection.slots.filter(filter);
      if (!filteredSlots.length) return;

      const collectionTotal = filteredSlots.length;
      total += collectionTotal;

      const result = this.buildGroupedLines(collection, collectionId as CollectionKey, filter, formatLabel);
      result && items.push({ ...result, line: `${result.line} (${collectionTotal})` });
    });

    if (!items.length) return '';

    return `${emoji} <b>${title}:</b> (Total: ${total})\n\n${this.renderGroupedLines(items)}`;
  }

  private buildDualGroupedSummary({
    duplicateFilter,
    duplicateLabel,
    duplicateEmoji,
    duplicateTitle,
    duplicateEmptyMessage,
    missingFilter,
    missingLabel,
    missingEmoji,
    missingTitle,
    missingEmptyMessage,
  }: {
    duplicateFilter: (slot: ISlot, collection: ICollection) => boolean;
    duplicateLabel: (slot: ISlot) => string;
    duplicateEmoji: string;
    duplicateTitle: string;
    duplicateEmptyMessage: string;
    missingFilter: (slot: ISlot, collection: ICollection) => boolean;
    missingLabel: (slot: ISlot) => string;
    missingEmoji: string;
    missingTitle: string;
    missingEmptyMessage: string;
  }): string {
    const duplicateItems: { groupId: string; line: string }[] = [];
    const missingItems: { groupId: string; line: string }[] = [];
    let duplicateTotal = 0;
    let missingTotal = 0;

    this._albumStore.album.forEach((collection, collectionId) => {
      const duplicateSlots = collection.slots.filter(slot => duplicateFilter(slot, collection));
      const missingSlots = collection.slots.filter(slot => missingFilter(slot, collection));

      if (duplicateSlots.length) {
        const collectionTotal = duplicateSlots.reduce((accumulator, slot) => accumulator + (slot.qty - 1), 0);
        duplicateTotal += collectionTotal;

        const duplicateResult = this.buildGroupedLines(
          collection,
          collectionId as CollectionKey,
          slot => duplicateFilter(slot, collection),
          duplicateLabel
        );
        duplicateResult &&
          duplicateItems.push({ ...duplicateResult, line: `${duplicateResult.line} (${collectionTotal})` });
      }

      if (missingSlots.length) {
        const collectionTotal = missingSlots.length;
        missingTotal += collectionTotal;

        const missingResult = this.buildGroupedLines(
          collection,
          collectionId as CollectionKey,
          slot => missingFilter(slot, collection),
          missingLabel
        );
        missingResult && missingItems.push({ ...missingResult, line: `${missingResult.line} (${collectionTotal})` });
      }
    });

    const duplicateSection = duplicateItems.length ? this.renderGroupedLines(duplicateItems) : duplicateEmptyMessage;
    const missingSection = missingItems.length ? this.renderGroupedLines(missingItems) : missingEmptyMessage;
    return `${duplicateEmoji} <b>${duplicateTitle}:</b> (Total: ${duplicateTotal})\n\n${duplicateSection}\n\n\n\n${missingEmoji} <b>${missingTitle}:</b> (Total: ${missingTotal})\n\n${missingSection}`;
  }

  private buildSpecialGroupedSummary({
    filter,
    formatLabel,
    emoji,
    title,
  }: {
    filter: (slot: ISlot, collection: ICollection) => boolean;
    formatLabel: (slot: ISlot) => string;
    emoji: string;
    title: string;
  }): string {
    const items: { groupId: string; line: string }[] = [];

    this._albumStore.album.forEach((collection, collectionId) => {
      const result = this.buildGroupedLines(
        collection,
        collectionId as CollectionKey,
        slot => filter(slot, collection),
        formatLabel
      );
      result && items.push(result);
    });

    if (!items.length) return '';
    return `${emoji} <b>${title}:</b>\n\n${this.renderGroupedLines(items)}`;
  }

  private isSpecialSlot(slot: ISlot, collection: ICollection): boolean {
    const specialTypes: SlotType[] = ['logo', 'team', 'legend'];
    const isSpecialCollection = collection.kind === 'fwc' || collection.kind === 'coca_cola';
    return isSpecialCollection || specialTypes.includes(slot.type);
  }

  generateOwnedString(): string {
    return this.buildGroupedSummary({
      filter: slot => slot.qty > 0,
      formatLabel: slot => (slot.qty > 1 ? `${slot.label}${this.toSuperscript(slot.qty)}` : slot.label),
      emoji: '✅',
      title: 'TENGO',
    });
  }

  generateMissingString(): string {
    return this.buildGroupedSummary({
      filter: slot => slot.qty === 0,
      formatLabel: slot => slot.label,
      emoji: '❌',
      title: 'ME FALTAN',
    });
  }

  generateDuplicatesString(): string {
    return this.buildGroupedSummary({
      filter: slot => slot.qty > 1,
      formatLabel: slot => (slot.qty > 2 ? `${slot.label}${this.toSuperscript(slot.qty - 1)}` : slot.label),
      emoji: '📌',
      title: 'MIS REPETIDOS',
    });
  }

  generateMissingAndDuplicatesString(): string {
    return this.buildDualGroupedSummary({
      duplicateFilter: slot => slot.qty > 1,
      duplicateLabel: slot => (slot.qty > 2 ? `${slot.label}${this.toSuperscript(slot.qty - 1)}` : slot.label),
      duplicateEmoji: '📌',
      duplicateTitle: 'MIS REPETIDOS',
      duplicateEmptyMessage: 'NO TENGO STICKERS REPETIDOS 🙅',
      missingFilter: slot => slot.qty === 0,
      missingLabel: slot => slot.label,
      missingEmoji: '❌',
      missingTitle: 'ME FALTAN',
      missingEmptyMessage: 'NO TENGO STICKERS QUE ME FALTEN 🙅',
    });
  }

  generateSpecialMissingAndDuplicatesString(): string {
    return this.buildDualGroupedSummary({
      duplicateFilter: (slot, collection) => slot.qty > 1 && this.isSpecialSlot(slot, collection),
      duplicateLabel: slot => (slot.qty > 2 ? `${slot.label}${this.toSuperscript(slot.qty - 1)}` : slot.label),
      duplicateEmoji: '📌⭐',
      duplicateTitle: 'ESPECIALES REPETIDOS',
      duplicateEmptyMessage: 'NO TENGO ESPECIALES REPETIDOS 🙅⭐',
      missingFilter: (slot, collection) => slot.qty === 0 && this.isSpecialSlot(slot, collection),
      missingLabel: slot => slot.label,
      missingEmoji: '❌⭐',
      missingTitle: 'ESPECIALES FALTANTES',
      missingEmptyMessage: 'NO TENGO ESPECIALES QUE ME FALTEN 🙅⭐',
    });
  }

  generateSpecialMissingString(): string {
    return this.buildSpecialGroupedSummary({
      filter: (slot, collection) => slot.qty === 0 && this.isSpecialSlot(slot, collection),
      formatLabel: slot => slot.label,
      emoji: '❌',
      title: 'ESPECIALES FALTANTES',
    });
  }

  generateSpecialDuplicatesString(): string {
    return this.buildSpecialGroupedSummary({
      filter: (slot, collection) => slot.qty > 1 && this.isSpecialSlot(slot, collection),
      formatLabel: slot => (slot.qty > 2 ? `${slot.label}${this.toSuperscript(slot.qty - 1)}` : slot.label),
      emoji: '📌',
      title: 'ESPECIALES REPETIDOS',
    });
  }
}
