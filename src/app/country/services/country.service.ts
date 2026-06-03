import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interfaces';
import { catchError, delay, map, Observable, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interfaces';
import { CountryMapper } from '../mappers/country.mapper';

const API_URL = 'https://restcountries.com/v3.1';
@Injectable({ providedIn: 'root' })
export class CountryService {
  private http = inject(HttpClient);

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`).pipe(
      map((restCountries) =>
        CountryMapper.mapRestCountryArrayToCountryArray(restCountries),
      ),
      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () =>
            new Error(`No se pudo obtener países con ese query '${query}' `),
        );
      }),
    );
  }

  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`).pipe(
      map((restCountries) =>
        CountryMapper.mapRestCountryArrayToCountryArray(restCountries),
      ),
      delay(3000),
      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () =>
            new Error(`No se pudo obtener países con ese query '${query}' `),
        );
      }),
    );
  }

  searchCountryByAlphaCode(code: string) {
    code = code.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/alpha/${code}`).pipe(
      map((restCountries) =>
          CountryMapper.mapRestCountryArrayToCountryArray(restCountries),
      ),
      map((countries) => {
        const country = countries.at(0);

        if (!country) {
          throw new Error(`No se pudo obtener paises con ese codigo '${code}' `);
        }

        return country;
      }),

      delay(3000),
      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () =>
            new Error(`No se pudo obtener países con ese código '${code}' `),
        );
      }),
    );
  }
}
