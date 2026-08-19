// Interfaces
import { ICountryConfig, IGroupConfig, ISpecialConfig } from '@interfaces/album.interface';
import { CollectionKey, CountryId, GroupId } from '@models/album.models';

// Config
import { COUNTRIES, FWC, COCACOLA, GROUPS } from '@config/album.config';

export const COUNTRY_MAP = new Map<CountryId, ICountryConfig>(COUNTRIES.map(c => [c.id, c]));
// console.log('COUNTRY_MAP', COUNTRY_MAP);

export const FWC_MAP = new Map<any, ISpecialConfig>(FWC.map(c => [c.id, c]));
// console.log('FWC_MAP', FWC_MAP);

export const COCA_MAP = new Map<any, ISpecialConfig>(COCACOLA.map(c => [c.id, c]));
// console.log('COCA_MAP', COCA_MAP);

export const GROUP_MAP = new Map<GroupId, IGroupConfig>(GROUPS.map(g => [g.id, g]));
// console.log('GROUP_MAP', GROUP_MAP);

export const COUNTRIES_BY_GROUP = new Map<GroupId, ICountryConfig[]>();
COUNTRIES.forEach(c => {
  const list = COUNTRIES_BY_GROUP.get(c.groupId) ?? [];
  list.push(c);
  COUNTRIES_BY_GROUP.set(c.groupId, list);
});
// console.log('COUNTRIES_BY_GROUP', COUNTRIES_BY_GROUP);

export const ALL_COLLECTION_KEYS: CollectionKey[] = [...GROUPS.map(g => g.id), ...COUNTRIES.map(c => c.id)];
// console.log('ALL_COLLECTION_KEYS', ALL_COLLECTION_KEYS);
