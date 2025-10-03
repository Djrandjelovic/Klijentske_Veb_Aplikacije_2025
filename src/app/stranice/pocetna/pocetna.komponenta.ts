import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FilmServis } from '../../servisi/film.servis';
import { Film } from '../../modeli/film.interfejs';

@Component({
  selector: 'app-pocetna',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./pocetna.styles.css'],
  template: `
    <div class="main-content">
      <!-- Hero sekcija sa video pozadinom -->
      <section class="hero-section">
        <div class="hero-video-container">
          <div class="hero-overlay"></div>
          <video class="hero-video" autoplay loop muted playsinline>
            <source src="https://assets.mixkit.co/videos/preview/mixkit-watching-a-movie-in-a-living-room-4809-large.mp4" type="video/mp4">
          </video>
        </div>
        
        <div class="container hero-container">
          <div class="row align-items-center min-vh-80">
            <div class="col-lg-8 col-xl-7 hero-content">
              <div class="student-badge">
                <i class="bi bi-mortarboard-fill"></i>
                <span>Za studente, od studenata</span>
              </div>
              
              <h1 class="hero-title">Studentski Cinema</h1>
              <p class="hero-subtitle">Tvoje omiljeno mesto za filmske večeri, studentske popuste i nezaboravne trenutke. Uživaj u najnovijim hitovima po pristupačnim cenama.</p>
              
              <div class="hero-buttons">
                <a routerLink="/filmovi" class="btn btn-primary btn-lg">
                  <i class="bi bi-film me-2"></i> Repertoar
                </a>
                <a routerLink="/student-zone" class="btn btn-outline-light btn-lg">
                  <i class="bi bi-mortarboard me-2"></i> Student Zona
                </a>
              </div>
              
              <div class="hero-stats">
                <div class="hero-stat">
                  <div class="hero-stat-number">{{ filmovi.length }}+</div>
                  <div class="hero-stat-label">Filmova</div>
                </div>
                <div class="hero-stat">
                  <div class="hero-stat-number">30%</div>
                  <div class="hero-stat-label">Studentski popust</div>
                </div>
                <div class="hero-stat">
                  <div class="hero-stat-number">24/7</div>
                  <div class="hero-stat-label">Dostupnost</div>
                </div>
              </div>
              
              <div class="now-playing-badge">
                <div class="pulse-dot"></div>
                <span>Trenutno prikazujemo</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="scroll-down-indicator">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <div>
            <span class="scroll-text">Skroluj za više</span>
          </div>
        </div>
      </section>
      
      <!-- Sekcija sa predstojećim filmovima -->
      <section class="upcoming-movies-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Predstojeće projekcije</h2>
            <p class="section-subtitle">Pogledaj šta te čeka u našem bioskopu</p>
          </div>
          
          <div class="movie-carousel">
            <div class="movie-card" *ngFor="let film of filmovi.slice(0, 4)">
              <div class="movie-poster">
                <img [src]="film.image || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'" [alt]="film.title">
                <div class="movie-overlay">
                  <a [routerLink]="['/film', film.id]" class="btn btn-sm btn-light">Detalji</a>
                </div>
                <div class="movie-badge" *ngIf="film.year >= 2025">
                  <i class="bi bi-star-fill"></i>
                  <span>Premijera</span>
                </div>
              </div>
              <div class="movie-info">
                <h3 class="movie-title">{{ film.title }}</h3>
                <div class="movie-meta">
                  <span class="movie-duration"><i class="bi bi-clock"></i> {{ film.duration }} min</span>
                  <span class="movie-rating"><i class="bi bi-star-fill"></i> {{ film.rating || '8.5' }}</span>
                </div>
                <div class="movie-showtime">
                  <span class="showtime-label">Danas:</span>
                  <div class="showtime-pills">
                    <span class="showtime-pill">16:30</span>
                    <span class="showtime-pill">19:00</span>
                    <span class="showtime-pill">21:45</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-5">
            <a routerLink="/filmovi" class="btn btn-outline-primary">
              <i class="bi bi-grid-3x3-gap me-2"></i> Pogledaj sve filmove
            </a>
          </div>
        </div>
      </section>
      
      <!-- Student zona sekcija -->
      <section class="student-zone-section">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6 mb-5 mb-lg-0">
              <div class="student-zone-content">
                <div class="section-badge">Ekskluzivno za studente</div>
                <h2 class="section-title">Student Zona</h2>
                <p class="section-description">Specijalni popusti, događaji i pogodnosti samo za studente. Pokaži indeks i uživaj u svim prednostima koje ti Studentski Cinema nudi.</p>
                
                <div class="benefits-list">
                  <div class="benefit-item">
                    <div class="benefit-icon">
                      <i class="bi bi-ticket-perforated"></i>
                    </div>
                    <div class="benefit-content">
                      <h4>30% popusta</h4>
                      <p>Na sve projekcije od ponedeljka do četvrtka</p>
                    </div>
                  </div>
                  
                  <div class="benefit-item">
                    <div class="benefit-icon">
                      <i class="bi bi-cup-straw"></i>
                    </div>
                    <div class="benefit-content">
                      <h4>2+1 gratis</h4>
                      <p>Na sve grickalice i pića uz studentsku karticu</p>
                    </div>
                  </div>
                  
                  <div class="benefit-item">
                    <div class="benefit-icon">
                      <i class="bi bi-calendar-event"></i>
                    </div>
                    <div class="benefit-content">
                      <h4>Studentske večeri</h4>
                      <p>Specijalni događaji i filmski maratoni</p>
                    </div>
                  </div>
                </div>
                
                <a routerLink="/student-zone" class="btn btn-primary mt-4">
                  <i class="bi bi-mortarboard me-2"></i> Saznaj više
                </a>
              </div>
            </div>
            
            <div class="col-lg-6">
              <div class="student-zone-image">
                <img src="https://images.unsplash.com/photo-1529798856831-427dfd0a1ab1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studenti u bioskopu" class="img-fluid rounded-4 shadow-lg">
                <div class="discount-badge">
                  <div class="discount-amount">-30%</div>
                  <div class="discount-text">za studente</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Filmski događaji sekcija -->
      <section class="events-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Predstojeći događaji</h2>
            <p class="section-subtitle">Specijalne projekcije i filmske večeri</p>
          </div>
          
          <div class="row g-4">
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">15</div>
                  <div class="event-month">OKT</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Filmski maraton" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge">Specijalni događaj</div>
                  <h3 class="event-title">Maraton horor filmova</h3>
                  <p class="event-description">Cela noć straha uz najbolje horor filmove svih vremena. Spremite se za adrenalinski doživljaj!</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>22:00 - 06:00</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Sala 1</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-outline-primary btn-sm mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">22</div>
                  <div class="event-month">OKT</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studentsko veče" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge student-badge-sm">Studentski događaj</div>
                  <h3 class="event-title">Studentsko filmsko veče</h3>
                  <p class="event-description">Specijalno veče za studente uz projekciju pobedničkih filmova sa studentskog festivala.</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>19:30</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>Sala 2</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-outline-primary btn-sm mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
            
            <div class="col-md-6 col-lg-4">
              <div class="event-card">
                <div class="event-date">
                  <div class="event-day">29</div>
                  <div class="event-month">OKT</div>
                </div>
                <div class="event-image">
                  <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Premijera filma" class="img-fluid">
                </div>
                <div class="event-content">
                  <div class="event-badge premiere-badge">Premijera</div>
                  <h3 class="event-title">Premijera: "Poslednji let"</h3>
                  <p class="event-description">Ekskluzivna premijera novog domaćeg filma uz prisustvo glumačke ekipe.</p>
                  <div class="event-details">
                    <div class="event-detail">
                      <i class="bi bi-clock"></i>
                      <span>20:00</span>
                    </div>
                    <div class="event-detail">
                      <i class="bi bi-geo-alt"></i>
                      <span>VIP Sala</span>
                    </div>
                  </div>
                  <a href="#" class="btn btn-outline-primary btn-sm mt-3">Rezerviši</a>
                </div>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-5">
            <a routerLink="/dogadjaji" class="btn btn-outline-primary">
              <i class="bi bi-calendar-event me-2"></i> Svi događaji
            </a>
          </div>
        </div>
      </section>
      
      <!-- Newsletter sekcija -->
      <section class="newsletter-section">
        <div class="container">
          <div class="newsletter-container">
            <div class="row align-items-center">
              <div class="col-lg-6 mb-4 mb-lg-0">
                <h2 class="newsletter-title">Ostani u toku sa svim novostima</h2>
                <p class="newsletter-description">Prijavi se na naš newsletter i budi prvi koji će saznati o novim filmovima, specijalnim događajima i studentskim popustima.</p>
              </div>
              
              <div class="col-lg-6">
                <form class="newsletter-form">
                  <div class="input-group">
                    <input type="email" class="form-control" placeholder="Tvoja email adresa" aria-label="Email adresa">
                    <button class="btn btn-primary" type="button">
                      <i class="bi bi-send-fill me-2"></i> Prijavi se
                    </button>
                  </div>
                  <div class="form-text text-light mt-2">
                    <i class="bi bi-shield-check me-1"></i> Nikada nećemo deliti tvoju email adresu. Pročitaj našu <a href="#" class="text-decoration-underline">politiku privatnosti</a>.
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Mobilna aplikacija sekcija -->
      <section class="app-section">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6 order-lg-2 mb-5 mb-lg-0">
              <div class="app-content">
                <div class="section-badge">Novo!</div>
                <h2 class="section-title">Preuzmi našu mobilnu aplikaciju</h2>
                <p class="section-description">Rezerviši karte, prati repertoar i uživaj u ekskluzivnim ponudama direktno sa svog telefona. Studentski Cinema je uvek u tvom džepu!</p>
                
                <div class="app-features">
                  <div class="app-feature">
                    <i class="bi bi-ticket-perforated-fill"></i>
                    <span>Brza rezervacija karata</span>
                  </div>
                  <div class="app-feature">
                    <i class="bi bi-bell-fill"></i>
                    <span>Obaveštenja o novim filmovima</span>
                  </div>
                  <div class="app-feature">
                    <i class="bi bi-star-fill"></i>
                    <span>Loyalty program za studente</span>
                  </div>
                </div>
                
                <div class="app-buttons">
                  <a href="#" class="app-button">
                    <i class="bi bi-apple"></i>
                    <div class="app-button-text">
                      <span class="small-text">Preuzmi na</span>
                      <span class="big-text">App Store</span>
                    </div>
                  </a>
                  <a href="#" class="app-button">
                    <i class="bi bi-google-play"></i>
                    <div class="app-button-text">
                      <span class="small-text">Preuzmi na</span>
                      <span class="big-text">Google Play</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            
            <div class="col-lg-6 order-lg-1">
              <div class="app-image">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Studentski Cinema mobilna aplikacija" class="img-fluid rounded-4 shadow-lg">
                <div class="app-qr-code">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://studentskicinema.com/app" alt="QR kod za aplikaciju" class="img-fluid">
                  <span>Skeniraj za preuzimanje</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class PocetnaKomponenta implements OnInit {
  filmovi: Film[] = [];

  constructor(private filmServis: FilmServis) {}

  ngOnInit(): void {
    this.ucitajFilmove();
  }

  ucitajFilmove(): void {
    this.filmServis.dohvatiFilmove().subscribe({
      next: (filmovi) => {
        this.filmovi = filmovi;
      },
      error: (greska) => {
        console.error('Greška pri učitavanju filmova:', greska);
      }
    });
  }
}