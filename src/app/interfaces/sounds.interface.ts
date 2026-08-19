import { CollectionKind, ISlot } from '@models/album.models';
import { AudioService } from '@sh-services/audio.service';

export interface ISoundConfig {
  kind: CollectionKind;
  slot: ISlot;
  countryCompleted: boolean;
  groupCompleted: boolean;
  specialCompleted: boolean;
}

export interface ISoundRules {
  condition: boolean;
  sound: SoundKey;
}

export type SoundKey = keyof AudioService['sounds'];
