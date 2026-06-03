import { CountryService } from './../../services/country.service';
import {
  Component,
  inject,
  resource,
  signal,
  ɵINPUT_SIGNAL_BRAND_WRITE_TYPE,
} from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';
import { CountryList } from '../../components/country-list/country-list';
import { RESTCountry } from '../../interfaces/rest-countries.interfaces';
import { CountryMapper } from '../../mappers/country.mapper';
import { count, firstValueFrom, of } from 'rxjs';
import { Country } from '../../interfaces/country.interfaces';
import { rxResource } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
  styles: ``,
})
export class ByCapitalPage {
  private countryService = inject(CountryService);
  query = signal('');

  //resource/rxResource permite pasarle varios parametros los cuales estara pendiente de cambios, lo cual si tiene cambios dispara un loader...

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([]);

      //Permite transofmra cualquier observable en promesa
      return this.countryService.searchByCapital(params.query);
    },
  });

  //TODO: Utilizando resource:
  // countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if (!params.query) return [];

  //     Permite transofmra cualquier observable en promesa
  //     return await firstValueFrom(
  //       this.countryService.searchByCapital(params.query),
  //     );
  //   },
  // });

  // isLoading = signal(false);
  // isError = signal<string | null>(null);
  // countries = signal<Country[]>([]);

  // onSearch(query: string) {
  //   if (this.isLoading()) return;

  //   this.isLoading.set(true);
  //   this.isError.set(null);

  //   this.countryService.searchByCapital(query).subscribe({
  //     next: (countries)=> {

  //       this.isLoading.set(false);
  //       this.countries.set(countries);
  //     },

  //     error: (err) => {
  //       console.log(err);
  //       this.isLoading.set(false);
  //       this.countries.set([]);
  //       this.isError.set(err);
  //     }
  //   })
  // }
}
