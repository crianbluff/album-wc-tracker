import { Pipe, PipeTransform } from '@angular/core';

const COUNTRY_FLAGS: Record<string, string> = {
  MEX: 'mx',
  KOR: 'kr',
  RSA: 'za',
  CZE: 'cz',

  CAN: 'ca',
  BIH: 'ba',
  QAT: 'qa',
  SUI: 'ch',

  BRA: 'br',
  MAR: 'ma',
  HAI: 'ht',
  SCO: 'gb-sct',

  USA: 'us',
  PAR: 'py',
  AUS: 'au',
  TUR: 'tr',

  GER: 'de',
  CUW: 'cw',
  CIV: 'ci',
  ECU: 'ec',

  NED: 'nl',
  JPN: 'jp',
  SWE: 'se',
  TUN: 'tn',

  BEL: 'be',
  EGY: 'eg',
  IRN: 'ir',
  NZL: 'nz',

  ESP: 'es',
  CPV: 'cv',
  KSA: 'sa',
  URU: 'uy',

  FRA: 'fr',
  SEN: 'sn',
  IRQ: 'iq',
  NOR: 'no',

  ARG: 'ar',
  ALG: 'dz',
  AUT: 'at',
  JOR: 'jo',

  POR: 'pt',
  COD: 'cd',
  UZB: 'uz',
  COL: 'co',

  ENG: 'gb-eng',
  CRO: 'hr',
  GHA: 'gh',
  PAN: 'pa',

  COCA_COLA: 'cefta',
  FWC: 'eu',
};

@Pipe({
  name: 'flagmoji',
})
export class FlagmojiPipe implements PipeTransform {
  transform(val: string): string {
    if (!val) return val;
    const code = COUNTRY_FLAGS[val.toUpperCase()];
    return code ? `fi fi-${code}` : '';
  }
}
