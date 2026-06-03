import { DecimalPipe } from '@angular/common';
import { Country } from './../../../interfaces/country.interfaces';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'country-information-page',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './country-information.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryInformation {
  country = input.required<Country>();

  populationDensity = computed(() => {
    const country = this.country();

    if (!country.area) {
      return 0;
    }

    return Math.round(country.population / country.area);
  });

  coatOfArmsUrl = computed(
    () => this.country().coatOfArmsSvg ?? this.country().coatOfArmsPng ?? '',
  );
}
