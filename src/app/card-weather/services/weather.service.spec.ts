import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { WeatherService } from './weather.service';

describe('WeatherService', () => {
  let service: WeatherService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(WeatherService);
    http = TestBed.inject(HttpTestingController);
  });

  it('should map the API response and skip failed cities', () => {
    service.selectedCities = ['Lodz', 'Berlin'];
    let names: string[] = [];
    service.getWeatherData().subscribe((data) => (names = data.map((item) => item.name)));
    const [lodz, berlin] = http.match((request) => request.url.includes('/weather'));
    lodz.flush({ id: 1, name: 'Lodz', main: { temp: 7 }, weather: [{ description: 'clear', icon: '01d' }] });
    berlin.flush('error', { status: 500, statusText: 'Server Error' });
    expect(names).toEqual(['Lodz']);
  });
});
