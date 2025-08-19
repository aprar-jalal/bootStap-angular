import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// Import your components
import { AppComponent } from './app.component';
import { HomeComponent } from './home.component'; // 👈 Make sure this path is correct

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
