// Interfaces
import { ICollectionConfig, ICountryConfig, IGroupConfig, ISpecialConfig } from '@interfaces/album.interface';
import { CollectionKind } from '@models/album.models';

// REGLAS POR KIND — única fuente de verdad de tamaños
export const COLLECTION_CONFIG: Record<CollectionKind, ICollectionConfig> = {
  country: { kind: 'country', size: 20 },
  coca_cola: { kind: 'coca_cola', size: 14 },
  fwc: { kind: 'fwc', size: 20 },
};

// GRUPOS
export const GROUPS: IGroupConfig[] = [
  { id: 'A', label: 'Grupo A', kind: 'country' },
  { id: 'B', label: 'Grupo B', kind: 'country' },
  { id: 'C', label: 'Grupo C', kind: 'country' },
  { id: 'D', label: 'Grupo D', kind: 'country' },
  { id: 'E', label: 'Grupo E', kind: 'country' },
  { id: 'F', label: 'Grupo F', kind: 'country' },
  { id: 'G', label: 'Grupo G', kind: 'country' },
  { id: 'H', label: 'Grupo H', kind: 'country' },
  { id: 'I', label: 'Grupo I', kind: 'country' },
  { id: 'J', label: 'Grupo J', kind: 'country' },
  { id: 'K', label: 'Grupo K', kind: 'country' },
  { id: 'L', label: 'Grupo L', kind: 'country' },
  { id: 'COCA_COLA', label: 'Coca Cola', kind: 'coca_cola' },
  { id: 'FWC', label: 'Fwc', kind: 'fwc' },
];

export const COCACOLA: ISpecialConfig[] = [
  {
    id: 'COCA_COLA',
    label: {
      es: 'Coca Cola',
    },
    groupId: 'COCA_COLA',
    emoji: '🥤',
    slots: [
      {
        label: '01',
        pos: 1,
        type: 'special',
      },

      {
        label: '02',
        pos: 2,
        type: 'special',
      },

      {
        label: '03',
        pos: 3,
        type: 'special',
      },

      {
        label: '04',
        pos: 4,
        type: 'special',
      },

      {
        label: '05',
        pos: 5,
        type: 'special',
      },

      {
        label: '06',
        pos: 6,
        type: 'special',
      },

      {
        label: '07',
        pos: 7,
        type: 'special',
      },

      {
        label: '08',
        pos: 8,
        type: 'special',
      },

      {
        label: '09',
        pos: 9,
        type: 'special',
      },

      {
        label: '10',
        pos: 10,
        type: 'special',
      },

      {
        label: '11',
        pos: 11,
        type: 'special',
      },

      {
        label: '12',
        pos: 12,
        type: 'special',
      },

      {
        label: '13',
        pos: 13,
        type: 'special',
      },

      {
        label: '14',
        pos: 14,
        type: 'special',
      },
    ],
  },
];

export const FWC: ISpecialConfig[] = [
  {
    id: 'FWC',
    groupId: 'FWC',
    label: {
      es: 'Fwc',
    },
    emoji: '🏆',
    slots: [
      {
        label: '00',
        pos: 1,
        type: 'special',
      },

      {
        label: '01',
        pos: 2,
        type: 'special',
      },

      {
        label: '02',
        pos: 3,
        type: 'special',
      },

      {
        label: '03',
        pos: 4,
        type: 'special',
      },

      {
        label: '04',
        pos: 5,
        type: 'special',
      },

      {
        label: '05',
        pos: 6,
        type: 'special',
      },

      {
        label: '06',
        pos: 7,
        type: 'special',
      },

      {
        label: '07',
        pos: 8,
        type: 'special',
      },

      {
        label: '08',
        pos: 9,
        type: 'special',
      },

      {
        label: '09',
        pos: 10,
        type: 'special',
      },

      {
        label: '10',
        pos: 11,
        type: 'special',
      },

      {
        label: '11',
        pos: 12,
        type: 'special',
      },

      {
        label: '12',
        pos: 13,
        type: 'special',
      },

      {
        label: '13',
        pos: 14,
        type: 'special',
      },

      {
        label: '14',
        pos: 15,
        type: 'special',
      },

      {
        label: '15',
        pos: 16,
        type: 'special',
      },

      {
        label: '16',
        pos: 17,
        type: 'special',
      },

      {
        label: '17',
        pos: 18,
        type: 'special',
      },

      {
        label: '18',
        pos: 19,
        type: 'special',
      },

      {
        label: '19',
        pos: 20,
        type: 'special',
      },
    ],
  },
];

// PAÍSES
export const COUNTRIES: ICountryConfig[] = [
  // Grupo A
  {
    id: 'MEX',
    capital: { es: '' },
    continent: 'North America',
    label: {
      es: 'México',
    },
    groupId: 'A',
    emoji: '🇲🇽',
    importantSlots: {
      logo: 1,
      goalkeepers: [2, 3],
      team: 13,
      captain: 15,
      legends: [20],
      defenders: [4, 5, 6, 7, 8, 9],
      midfielders: [10, 11, 12, 14, 15, 16],
      forwards: [17, 18, 19, 20],
    },
    slots: [
      {
        label: '01',
        pos: 1,
        type: 'logo',
      },

      {
        label: '13',
        pos: 2,
        type: 'team',
      },

      {
        label: '20',
        pos: 3,
        isLegend: true,
        type: 'legend',
      },

      {
        label: '02',
        pos: 4,
        type: 'captain',
        isLegend: false,
        club: 'Club América',
        clubCountry: 'MEX',
        height: '1.80m',
        fullName: 'Luis Malagón',
        birthDate: '02-03-1997',
        weight: '78kg',
        position: 'goalkeeper',
        totalGoals: 5,
        matchesPlayedWithCountry: 20,
        matchesPlayedWithClubs: 20,
      },

      {
        label: '03',
        pos: 5,
        type: 'goalkeeper',
      },

      {
        label: '04',
        pos: 6,
        type: 'defenser',
      },

      {
        label: '05',
        pos: 7,
        type: 'defenser',
      },

      {
        label: '06',
        pos: 8,
        type: 'defenser',
      },

      {
        label: '07',
        pos: 9,
        type: 'defenser',
      },

      {
        label: '08',
        pos: 10,
        type: 'defenser',
      },

      {
        label: '09',
        pos: 11,
        type: 'defenser',
      },

      {
        label: '10',
        pos: 12,
        type: 'defenser',
      },

      {
        label: '11',
        pos: 13,
        type: 'midfielder',
      },

      {
        label: '12',
        pos: 14,
        type: 'midfielder',
      },

      {
        label: '14',
        pos: 15,
        type: 'midfielder',
      },

      {
        label: '15',
        pos: 16,
        type: 'midfielder',
      },

      {
        label: '16',
        pos: 17,
        type: 'midfielder',
      },

      {
        label: '17',
        pos: 18,
        type: 'forward',
      },

      {
        label: '18',
        pos: 19,
        type: 'forward',
      },

      {
        label: '19',
        pos: 20,
        type: 'forward',
      },
    ],
  },
  {
    id: 'RSA',
    label: { es: 'Sudáfrica' },
    capital: { es: 'Pretoria' },
    continent: 'Africa',
    groupId: 'A',
    emoji: '🇿🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'KOR',
    label: { es: 'Corea del Sur' },
    capital: { es: 'Seúl' },
    continent: 'Asia',
    groupId: 'A',
    emoji: '🇰🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'CZE',
    label: { es: 'República Checa' },
    capital: { es: 'Praga' },
    continent: 'Europe',
    groupId: 'A',
    emoji: '🇨🇿',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo B
  {
    id: 'CAN',
    label: { es: 'Canadá' },
    capital: { es: 'Ottawa' },
    continent: 'North America',
    groupId: 'B',
    emoji: '🇨🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'BIH',
    label: { es: 'Bosnia y Herzegovina' },
    capital: { es: 'Sarajevo' },
    continent: 'Europe',
    groupId: 'B',
    emoji: '🇧🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'QAT',
    label: { es: 'Catar' },
    capital: { es: 'Doha' },
    continent: 'Asia',
    groupId: 'B',
    emoji: '🇶🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'SUI',
    label: { es: 'Suiza' },
    capital: { es: 'Berna' },
    continent: 'Europe',
    groupId: 'B',
    emoji: '🇨🇭',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo C
  {
    id: 'BRA',
    label: { es: 'Brasil' },
    capital: { es: 'Brasilia' },
    continent: 'South America',
    groupId: 'C',
    emoji: '🇧🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'MAR',
    label: { es: 'Marruecos' },
    capital: { es: 'Rabat' },
    continent: 'Africa',
    groupId: 'C',
    emoji: '🇲🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'HAI',
    label: { es: 'Haití' },
    capital: { es: 'Puero Principe' },
    continent: 'Central America',
    groupId: 'C',
    emoji: '🇭🇹',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'SCO',
    label: { es: 'Escocia' },
    capital: { es: 'Edimburgo' },
    continent: 'Europe',
    groupId: 'C',
    emoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo D
  {
    id: 'USA',
    label: { es: 'Estados Unidos' },
    capital: { es: 'Washington' },
    continent: 'North America',
    groupId: 'D',
    emoji: '🇺🇸',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'PAR',
    label: { es: 'Paraguay' },
    capital: { es: 'Asunción' },
    continent: 'South America',
    groupId: 'D',
    emoji: '🇵🇾',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'AUS',
    label: { es: 'Australia' },
    capital: { es: 'Canberra' },
    continent: 'Oceania',
    groupId: 'D',
    emoji: '🇦🇺',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'TUR',
    label: { es: 'Turquía' },
    capital: { es: 'Ankara' },
    continent: 'Asia',
    groupId: 'D',
    emoji: '🇹🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo E
  {
    id: 'GER',
    label: { es: 'Alemania' },
    capital: { es: 'Berlín' },
    continent: 'Europe',
    groupId: 'E',
    emoji: '🇩🇪',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'CUW',
    label: { es: 'Curazao' },
    capital: { es: 'Willemstad' },
    continent: 'Central America',
    groupId: 'E',
    emoji: '🇨🇼',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'CIV',
    label: { es: 'Costa de Marfil' },
    capital: { es: 'Yamusukro' },
    continent: 'Africa',
    groupId: 'E',
    emoji: '🇨🇮',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'ECU',
    label: { es: 'Ecuador' },
    capital: { es: 'Quito' },
    continent: 'South America',
    groupId: 'E',
    emoji: '🇪🇨',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo F
  {
    id: 'NED',
    label: { es: 'Países Bajos' },
    capital: { es: 'Amsterdam' },
    continent: 'Europe',
    groupId: 'F',
    emoji: '🇳🇱',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'JPN',
    label: { es: 'Japón' },
    capital: { es: 'Tokyo' },
    continent: 'Asia',
    groupId: 'F',
    emoji: '🇯🇵',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'SWE',
    label: { es: 'Suecia' },
    capital: { es: 'Estocolmo' },
    continent: 'Europe',
    groupId: 'F',
    emoji: '🇸🇪',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'TUN',
    label: { es: 'Túnez' },
    capital: { es: 'Túnez' },
    continent: 'Africa',
    groupId: 'F',
    emoji: '🇹🇳',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo G
  {
    id: 'BEL',
    label: { es: 'Bélgica' },
    capital: { es: 'Bruselas' },
    continent: 'Europe',
    groupId: 'G',
    emoji: '🇧🇪',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'EGY',
    label: { es: 'Egipto' },
    capital: { es: 'El Cairo' },
    continent: 'Africa',
    groupId: 'G',
    emoji: '🇪🇬',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'IRN',
    label: { es: 'Irán' },
    capital: { es: 'Teherán' },
    continent: 'Asia',
    groupId: 'G',
    emoji: '🇮🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'NZL',
    label: { es: 'Nueva Zelanda' },
    capital: { es: 'Wellington' },
    continent: 'Oceania',
    groupId: 'G',
    emoji: '🇳🇿',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo H
  {
    id: 'ESP',
    label: { es: 'España' },
    capital: { es: 'Madrid' },
    continent: 'Europe',
    groupId: 'H',
    emoji: '🇪🇸',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'CPV',
    label: { es: 'Cabo Verde' },
    capital: { es: 'Praia' },
    continent: 'Africa',
    groupId: 'H',
    emoji: '🇨🇻',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'KSA',
    label: { es: 'Arabia Saudita' },
    capital: { es: 'Riad' },
    continent: 'Asia',
    groupId: 'H',
    emoji: '🇸🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'URU',
    label: { es: 'Uruguay' },
    capital: { es: 'Montevideo' },
    continent: 'South America',
    groupId: 'H',
    emoji: '🇺🇾',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo I
  {
    id: 'FRA',
    label: { es: 'Francia' },
    capital: { es: 'Paris' },
    continent: 'Europe',
    groupId: 'I',
    emoji: '🇫🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'SEN',
    label: { es: 'Senegal' },
    capital: { es: 'Dakar' },
    continent: 'Africa',
    groupId: 'I',
    emoji: '🇸🇳',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'IRQ',
    label: { es: 'Irak' },
    capital: { es: 'Bagdad' },
    continent: 'Asia',
    groupId: 'I',
    emoji: '🇮🇶',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'NOR',
    label: { es: 'Noruega' },
    capital: { es: 'Oslo' },
    continent: 'Europe',
    groupId: 'I',
    emoji: '🇳🇴',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo J
  {
    id: 'ARG',
    label: { es: 'Argentina' },
    capital: { es: 'Buenos Aires' },
    continent: 'South America',
    groupId: 'J',
    emoji: '🇦🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'ALG',
    label: { es: 'Argelia' },
    capital: { es: 'Argel' },
    continent: 'Africa',
    groupId: 'J',
    emoji: '🇩🇿',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'AUT',
    label: { es: 'Austria' },
    capital: { es: 'Viena' },
    continent: 'Europe',
    groupId: 'J',
    emoji: '🇦🇹',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'JOR',
    label: { es: 'Jordania' },
    capital: { es: 'Amán' },
    continent: 'Asia',
    groupId: 'J',
    emoji: '🇯🇴',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo K
  {
    id: 'POR',
    label: { es: 'Portugal' },
    capital: { es: 'Lisboa' },
    continent: 'Europe',
    groupId: 'K',
    emoji: '🇵🇹',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'COD',
    label: { es: 'RD Congo' },
    capital: { es: 'Kinsasa' },
    continent: 'Africa',
    groupId: 'K',
    emoji: '🇨🇩',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'UZB',
    label: { es: 'Uzbekistán' },
    capital: { es: 'Taskent' },
    continent: 'Asia',
    groupId: 'K',
    emoji: '🇺🇿',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'COL',
    label: { es: 'Colombia' },
    capital: { es: 'Bogotá' },
    continent: 'South America',
    groupId: 'K',
    emoji: '🇨🇴',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  // Grupo L
  {
    id: 'ENG',
    label: { es: 'Inglaterra' },
    capital: { es: 'Londres' },
    continent: 'Europe',
    groupId: 'L',
    emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'CRO',
    label: { es: 'Croacia' },
    capital: { es: 'Zagreb' },
    continent: 'Europe',
    groupId: 'L',
    emoji: '🇭🇷',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'GHA',
    label: { es: 'Ghana' },
    capital: { es: 'Acra' },
    continent: 'Africa',
    groupId: 'L',
    emoji: '🇬🇭',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
  {
    id: 'PAN',
    label: { es: 'Panamá' },
    capital: { es: 'Ciudad de Panamá' },
    continent: 'Central America',
    groupId: 'L',
    emoji: '🇵🇦',
    importantSlots: { logo: 1, goalkeepers: [2, 3], team: 13, captain: 15 },
  },
];
