// Interfaces
import {
  Continent,
  CollectionKind,
  CollectionKey,
  CountryId,
  GroupId,
  ISlot,
  NormalGroupId,
  SlotType,
  SpecialGroupId,
} from '@models/album.models';

export interface ICollectionConfig {
  kind: CollectionKind;
  size: number;
}

export interface IGroupConfig {
  id: GroupId;
  label: string;
  kind: CollectionKind;
}

export interface IImportantSlots {
  logo: number;
  goalkeepers: number[];
  team: number;
  captain: number;
  legends?: number[];
  defenders?: number[];
  midfielders?: number[];
  forwards?: number[];
}

// slot en config — sin qty ni id (se generan en el servicio)
export type ISlotConfig = Omit<ISlot, 'qty' | 'id'>;

export interface ILang {
  es: string;
  en?: string;
}

export interface ICountryConfig {
  id: CountryId;
  label: ILang;
  continent: Continent;
  groupId: NormalGroupId;
  capital?: ILang;
  emoji: string;
  importantSlots: IImportantSlots;
  slots?: ISlotConfig[];
}

export interface ISpecialConfig {
  id: SpecialGroupId;
  label: ILang;
  groupId: SpecialGroupId;
  emoji: string;
  slots: ISlotConfig[];
}

export interface IProgress {
  filled: number;
  total: number;
  percent: number;
}

export interface IGroupView {
  id: GroupId;
  label: string;
  kind: CollectionKind;
  progress: IProgress;
  countries?: ICountryView[];
  slots?: ISlot[];
}

export interface ICountryView {
  id: CountryId;
  name: string;
  emoji: string;
  progress: IProgress;
  slots: ISlot[];
}

export interface IMissingEntry {
  collectionId: CollectionKey;
  slotPos: number;
  type: SlotType;
}

export interface IMissingSummary {
  totalMissing: number;
  entries: IMissingEntry[];
}

export interface IDuplicateEntry {
  collectionId: CollectionKey;
  slotPos: number;
  qty: number;
}

export interface IDuplicateSummary {
  totalRepeated: number;
  entries: IDuplicateEntry[];
}

export interface IStickerEvent {
  collectionId: CollectionKey;
  slot: ISlot;
}
