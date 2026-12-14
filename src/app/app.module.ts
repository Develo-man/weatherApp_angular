import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WeatherModule } from './card-weather/weather.module';
import { WeatherService } from './card-weather/services/weather.service';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, AppRoutingModule, WeatherModule],
  providers: [WeatherService, provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}

