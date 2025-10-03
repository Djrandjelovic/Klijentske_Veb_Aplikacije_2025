import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmServis } from '../../servisi/film.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';
import { Film } from '../../modeli/film.interfejs';

@Component({
  selector: 'app-detalji-filma',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding-top: 90px;" *ngIf="film">
      <!-- Sekcija heroja -->
      <section class="position-relative" style="height: 70vh; overflow: hidden; background: var(--tamna-pozadina);">
        <img [src]="film.image" [alt]="film.title" 
             class="w-100 h-100" style="object-fit: cover; filter: brightness(0.25) blur(2px);">
        <div class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-end" 
             style="background: linear-gradient(transparent 30%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0.95) 100%);">
          <div class="container">
            <div class="row">
              <div class="col-12 text-white pb-5">
                <button class="btn btn-outline-light mb-4" (click)="vratiSeNazad()">
                  ← Nazad na filmove
                </button>
                <h1 class="naslov-veliki mb-3 pojavi-se-gore">{{ film.title }}</h1>
                <div class="d-flex align-items-center mb-4 pojavi-se-gore">
                  <div class="ocena-zvezdice me-4">
                    <span *ngFor="let zvezdica of dohvatiZvezdice()" [class.prazna-zvezdica]="!zvezdica">★</span>
                    <span class="ms-2">({{ film.rating }}/5)</span>
                  </div>
                  <span class="badge bg-primary me-2 fs-6 p-2">{{ film.year }}</span>
                  <span class="badge bg-secondary me-2 fs-6 p-2">{{ film.genre }}</span>
                  <span class="badge bg-info fs-6 p-2">{{ film.duration }} min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Detalji filma -->
      <section class="py-5" style="background: var(--tamna-pozadina);">
        <div class="container">
          <div class="row">
            <div class="col-lg-8">
              <div class="mb-5">
                <h3 class="mb-4 tekst-gradijent">📖 Opis filma</h3>
                <div class="karta">
                  <div class="karta-telo">
                    <p class="lead">{{ film.description }}</p>
                  </div>
                </div>
              </div>
              
              <div class="mb-5" *ngIf="film.plot">
                <h3 class="mb-4 tekst-gradijent">🎭 Radnja</h3>
                <div class="karta">
                  <div class="karta-telo">
                    <p>{{ film.plot }}</p>
                  </div>
                </div>
              </div>
              
              <div class="mb-5" *ngIf="film.cast && film.cast.length > 0">
                <h3 class="mb-4 tekst-gradijent">🎬 Glumci</h3>
                <div class="karta">
                  <div class="karta-telo">
                    <div class="d-flex flex-wrap gap-2">
                      <span *ngFor="let glumac of film.cast" class="badge bg-secondary fs-6 p-2">
                        {{ glumac }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="col-lg-4">
              <div class="karta sticky-top" style="top: 120px;">
                <div class="karta-zaglavlje text-center">
                  <h5 class="mb-0">🎟️ Informacije o filmu</h5>
                </div>
                <div class="karta-telo">
                  <div class="mb-3">
                    <strong class="text-muted">🎬 Režiser:</strong>
                    <p class="mb-0 mt-1">{{ film.director }}</p>
                  </div>
                  
                  <div class="mb-3">
                    <strong class="text-muted">📅 Godina:</strong>
                    <p class="mb-0 mt-1">{{ film.year }}</p>
                  </div>
                  
                  <div class="mb-3">
                    <strong class="text-muted">⏱️ Trajanje:</strong>
                    <p class="mb-0 mt-1">{{ film.duration }} minuta</p>
                  </div>
                  
                  <div class="mb-4">
                    <strong class="text-muted">🎭 Žanr:</strong>
                    <p class="mb-0 mt-1">{{ film.genre }}</p>
                  </div>
                  
                  <div class="d-grid gap-3">
                    <button 
                      *ngIf="prijavljen" 
                      class="btn btn-lg"
                      [class.btn-success]="filmSacuvan"
                      [class.btn-outline-success]="!filmSacuvan"
                      (click)="promeniStanjeSacuvano()">
                      {{ filmSacuvan ? '★ Sačuvano' : '☆ Sačuvaj film' }}
                    </button>
                    
                    <button class="btn btn-primary btn-lg">
                      🎟️ Rezerviši kartu
                    </button>
                    
                    <button class="btn btn-outline-primary btn-lg">
                      📤 Podeli
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    
    <!-- Stanje učitavanja -->
    <div style="padding-top: 90px;" *ngIf="ucitavanje">
      <div class="container">
        <div class="text-center py-5">
          <div class="spinner-border text-primary mb-3" role="status">
            <span class="visually-hidden">Učitavanje...</span>
          </div>
          <h4>Učitavamo detalje filma...</h4>
        </div>
      </div>
    </div>
    
    <!-- Nije pronađen -->
    <div style="padding-top: 90px;" *ngIf="!film && !ucitavanje">
      <div class="container">
        <div class="text-center py-5">
          <div style="font-size: 4rem; margin-bottom: 1rem;">🎬</div>
          <h2>Film nije pronađen</h2>
          <p class="text-muted mb-4">Film koji tražite ne postoji ili je uklonjen.</p>
          <button class="btn btn-primary" (click)="vratiSeNazad()">Nazad na filmove</button>
        </div>
      </div>
    </div>
  `
})
export class DetaljiFilmaKomponenta implements OnInit {
  film: Film | null = null;
  ucitavanje = true;
  filmSacuvan = false;
  prijavljen = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private filmServis: FilmServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}

  ngOnInit(): void {
    this.prijavljen = this.autentifikacijaServis.daLiJePrijavljen();
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.ucitajFilm(id);
    } else {
      this.ucitavanje = false;
    }
  }

  ucitajFilm(id: number): void {
    this.filmServis.dohvatiFilmPoId(id).subscribe({
      next: (film) => {
        this.film = film;
        this.filmSacuvan = this.filmServis.daLiJeFilmSacuvan(film.id);
        this.ucitavanje = false;
      },
      error: (greska) => {
        console.error('Greška pri učitavanju filma:', greska);
        this.ucitavanje = false;
      }
    });
  }

  dohvatiZvezdice(): boolean[] {
    if (!this.film) return [];
    const zvezdice = [];
    for (let i = 1; i <= 5; i++) {
      zvezdice.push(i <= Math.round(this.film.rating));
    }
    return zvezdice;
  }

  promeniStanjeSacuvano(): void {
    if (!this.film || !this.prijavljen) return;

    if (this.filmSacuvan) {
      this.filmServis.ukloniFilm(this.film.id);
    } else {
      this.filmServis.sacuvajFilm(this.film);
    }
    this.filmSacuvan = !this.filmSacuvan;
  }

  vratiSeNazad(): void {
    this.router.navigate(['/filmovi']);
  }
}