export interface Country {
  cca2: string;
  cca3: string;
  flag: string;
  flagSvg: string;
  flagAlt: string;
  name: string;
  officialName: string;
  capital: string[];
  population: number;
  region: string;
  subregion: string;
  area: number;
  languages: string[];
  currencies: string[];
  timezones: string[];
  continents: string[];
  borders: string[];
  maps: CountryMaps;
  coatOfArmsSvg?: string;
  coatOfArmsPng?: string;
  independent: boolean;
  unMember: boolean;
  startOfWeek: string;
  carSide: string;
  carSigns: string[];
  tld: string[];
  fifa?: string;
  latlng: number[];
}

export interface CountryMaps {
  googleMaps: string;
  openStreetMaps: string;
}
