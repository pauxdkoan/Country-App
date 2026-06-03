import type { Country } from '../interfaces/country.interfaces';
import type { RESTCountry } from '../interfaces/rest-countries.interfaces';

export class CountryMapper {
  static mapRestCountryToCountry(item: RESTCountry): Country {
    const name = item.translations?.['spa']?.common ?? item.name.common;
    const officialName =
      item.translations?.['spa']?.official ?? item.name.official;

    return {
      name,
      officialName,
      capital: item.capital ?? [],
      cca2: item.cca2,
      cca3: item.cca3,
      flag: item.flag,
      population: item.population,
      flagSvg: item.flags?.svg ?? item.flags?.png ?? '',
      flagAlt: item.flags?.alt ?? `Bandera de ${name}`,
      region: item.region ?? 'Sin region',
      subregion: item.subregion ?? 'Sin subregion',
      area: item.area ?? 0,
      languages: Object.values(item.languages ?? {}),
      currencies: Object.values(item.currencies ?? {}).map((currency) =>
        currency.symbol ? `${currency.name} (${currency.symbol})` : currency.name,
      ),
      timezones: item.timezones ?? [],
      continents: item.continents ?? [],
      borders: item.borders ?? [],
      maps: {
        googleMaps: item.maps?.googleMaps ?? '',
        openStreetMaps: item.maps?.openStreetMaps ?? '',
      },
      coatOfArmsSvg: item.coatOfArms?.svg,
      coatOfArmsPng: item.coatOfArms?.png,
      independent: item.independent ?? false,
      unMember: item.unMember ?? false,
      startOfWeek: this.mapStartOfWeek(item.startOfWeek),
      carSide: this.mapCarSide(item.car?.side),
      carSigns: item.car?.signs ?? [],
      tld: item.tld ?? [],
      fifa: item.fifa,
      latlng: item.latlng ?? [],
    };
  }

  static mapRestCountryArrayToCountryArray(items: RESTCountry[]): Country[] {
    return items.map((item) => this.mapRestCountryToCountry(item));
  }

  private static mapCarSide(side?: string): string {
    const sides: Record<string, string> = {
      left: 'Izquierda',
      right: 'Derecha',
    };

    return side ? (sides[side] ?? side) : 'Sin dato';
  }

  private static mapStartOfWeek(day?: string): string {
    const days: Record<string, string> = {
      monday: 'Lunes',
      saturday: 'Sabado',
      sunday: 'Domingo',
    };

    return day ? (days[day] ?? day) : 'Sin dato';
  }
}
