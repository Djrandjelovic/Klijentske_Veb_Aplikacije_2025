import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { ZaglavljeKomponenta } from './app/komponente/zaglavlje/zaglavlje.komponenta';
import { FooterKomponenta } from './app/komponente/footer/footer.komponenta';
import { PocetnaKomponenta } from './app/stranice/pocetna/pocetna.komponenta';
import { FilmoviKomponenta } from './app/stranice/filmovi/filmovi.komponenta';
import { DetaljiFilmaKomponenta } from './app/stranice/detalji-filma/detalji-filma.komponenta';
import { PrijavaKomponenta } from './app/stranice/prijava/prijava.komponenta';
import { SacuvaniFilmoviKomponenta } from './app/stranice/sacuvani-filmovi/sacuvani-filmovi.komponenta';
import { ONamaKomponenta } from './app/stranice/o-nama/o-nama.komponenta';
import { ProfilKomponenta } from './app/stranice/profil/profil.komponenta';
import { StudentZonaKomponenta } from './app/stranice/student-zone/student-zone.komponenta';
import { DogadjajiKomponenta } from './app/stranice/dogadjaji/dogadjaji.komponenta';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ZaglavljeKomponenta, FooterKomponenta],
  styles: [`
    main {
      min-height: calc(100vh - 80px);
    }
  `],
  template: `
    <app-zaglavlje></app-zaglavlje>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `
})
export class App {}

const rute = [
  { path: '', component: PocetnaKomponenta },
  { path: 'filmovi', component: FilmoviKomponenta },
  { path: 'film/:id', component: DetaljiFilmaKomponenta },
  { path: 'prijava', component: PrijavaKomponenta },
  { path: 'sacuvani-filmovi', component: SacuvaniFilmoviKomponenta },
  { path: 'profil', component: ProfilKomponenta },
  { path: 'o-nama', component: ONamaKomponenta },
  { path: 'student-zone', component: StudentZonaKomponenta },
  { path: 'dogadjaji', component: DogadjajiKomponenta },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(App, {
  providers: [
    provideRouter(rute),
    provideHttpClient()
  ]
});