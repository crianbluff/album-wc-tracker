export type SlotType =
  | 'normal'
  | 'special'
  | 'legend'
  | 'logo'
  | 'goalkeeper'
  | 'team'
  | 'captain'
  | 'forward'
  | 'defenser'
  | 'midfielder';
export type Continent =
  | 'North America'
  | 'South America'
  | 'Central America'
  | 'Europe'
  | 'Asia'
  | 'Africa'
  | 'Oceania';

export interface ISlot {
  id: string;
  pos: number;
  label: string;
  qty: number;
  type: SlotType;

  isLegend?: boolean;
  club?: string;
  clubCountry?: string;
  height?: string;
  fullName?: string;
  birthDate?: string;
  weight?: string;
  position?: string;
  totalGoals?: number;
  matchesPlayedWithCountry?: number;
  matchesPlayedWithClubs?: number;
}

export type CollectionKind = 'country' | 'coca_cola' | 'fwc';

export interface ICollection {
  id: string;
  kind: CollectionKind;
  groupId: string;
  slots: ISlot[];
}

export type NormalGroupId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L';
export type SpecialGroupId = 'COCA_COLA' | 'FWC';
export type GroupId = NormalGroupId | SpecialGroupId;

export const COUNTRY_IDS = [
  'MEX',
  'KOR',
  'RSA',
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
] as const;

export type CountryId = (typeof COUNTRY_IDS)[number];
export type CollectionKey = CountryId | GroupId;
export type Album = Map<CollectionKey, ICollection>;

export type ToastCase = {
  condition: (diff: number, counter: number, initialQty: number) => boolean;
  emoji: string;
  message: (diff: number, counter: number) => string;
  type: 'success' | 'warning';
};

export interface ITradePayload {
  give: Record<number, number[]>; // lo que A le da a B (pos de slots)
  receive: Record<number, number[]>; // lo que B le da a A
}
