import { BrowserModule } from '@angular/platform-browser';
import { RosterComponent } from './roster/roster.component';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgModule } from '@angular/core';

@NgModule({
  declarations: [
    AppComponent,
    // ...other components
    RosterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    // ...
  ],
  // ...
})
export class AppModule {}
