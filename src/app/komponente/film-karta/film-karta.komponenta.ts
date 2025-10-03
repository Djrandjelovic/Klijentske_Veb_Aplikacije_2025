import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Film } from '../../modeli/film.interfejs';
import { FilmServis } from '../../servisi/film.servis';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-film-karta',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="film-karta-wrapper">
      <div class="film-karta pojavi-se h-100" [routerLink]="['/film', film.id]">
        <div class="position-relative h-100 d-flex flex-column">
          <div class="film-slika-wrapper">
            <img 
              [src]="proverenaSlika" 
              [alt]="film.title" 
              class="film-slika" 
              loading="lazy"
            >
            <div class="film-badge" *ngIf="filmSacuvan">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
              </svg>
            </div>
          </div>
          <div class="film-prekrivka">
            <h5 class="film-naslov">{{ film.title }}</h5>
            <p class="film-meta">{{ film.year }} • {{ film.genre }}</p>
            <div class="d-flex justify-content-between align-items-center mt-auto">
              <div class="ocena-zvezdice">
                <div class="rating-stars">
                  <div class="rating-stars-filled" [style.width.%]="film.rating * 20"></div>
                </div>
                <div class="d-flex align-items-center">
                  <small class="ms-2 rating-value">{{ film.rating.toFixed(1) }}</small>
                  <small class="ms-2 text-muted" *ngIf="film.ratingCount">({{ film.ratingCount }})</small>
                  <small class="ms-2 text-muted" *ngIf="film.commentCount">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" class="bi bi-chat-text" viewBox="0 0 16 16">
                      <path d="M2.678 11.894a1 1 0 0 1 .287.801 10.97 10.97 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8.06 8.06 0 0 0 8 14c3.996 0 7-2.807 7-6 0-3.192-3.004-6-7-6S1 4.808 1 8c0 1.468.617 2.83 1.678 3.894zm-.493 3.905a21.682 21.682 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a9.68 9.68 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9.06 9.06 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105z"/>
                      <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zM4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8zm0 2.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    {{ film.commentCount }}
                  </small>
                </div>
              </div>
              <button 
                *ngIf="prijavljen" 
                class="btn-save"
                [class.saved]="filmSacuvan"
                (click)="promeniStanjeSacuvano($event)"
                [title]="filmSacuvan ? 'Ukloni iz sačuvanih' : 'Sačuvaj film'">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FilmKartaKomponenta implements OnInit {
  @Input() film!: Film;
  filmSacuvan = false;
  prijavljen = false;
  proverenaSlika = '';

  // Fallback slike za filmove
  private fallbackSlike = [
    'https://images.unsplash.com/photo-1542204165-65bf26472b9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  ];

  constructor(
    private filmServis: FilmServis,
    private autentifikacijaServis: AutentifikacijaServis
  ) {}

  ngOnInit(): void {
    this.prijavljen = this.autentifikacijaServis.daLiJePrijavljen();
    this.filmSacuvan = this.filmServis.daLiJeFilmSacuvan(this.film.id);
    this.postaviSliku();
  }
  
  private postaviSliku(): void {
    // Proveri da li film ima validnu sliku
    if (this.film.image && this.film.image.startsWith('http')) {
      this.proverenaSlika = this.film.image;
    } else {
      // Ako nema validnu sliku, koristi fallback sliku na osnovu ID-a filma
      const index = this.film.id % this.fallbackSlike.length;
      this.proverenaSlika = this.fallbackSlike[index];
    }
  }

  dohvatiZvezdice(): boolean[] {
    const zvezdice = [];
    for (let i = 1; i <= 5; i++) {
      zvezdice.push(i <= Math.round(this.film.rating));
    }
    return zvezdice;
  }

  promeniStanjeSacuvano(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    
    if (!this.prijavljen) return;

    if (this.filmSacuvan) {
      this.filmServis.ukloniFilm(this.film.id);
    } else {
      this.filmServis.sacuvajFilm(this.film);
    }
    this.filmSacuvan = !this.filmSacuvan;
  }
}