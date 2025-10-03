import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmServis } from '../../servisi/film.servis';
import { Film } from '../../modeli/film.interfejs';

@Component({
  selector: 'app-filter-filmova',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="sekcija-filtera">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <!-- Traka pretrage -->
            <div class="kontejner-pretrage mb-4">
              <div class="position-relative">
                <i class="ikona-pretrage">🔍</i>
                <input 
                  type="text" 
                  class="unos-pretrage" 
                  placeholder="Pretražite filmove po naslovu, režiseru, žanru..."
                  [(ngModel)]="terminPretrage"
                  (input)="promenaTerminaPretrage()">
              </div>
            </div>
            
            <!-- Napredni filteri -->
            <div class="napredni-filteri mb-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="mb-0 text-uppercase">Napredni filteri</h5>
                <button 
                  class="btn btn-sm btn-link" 
                  (click)="prikaziNapredneFiltere = !prikaziNapredneFiltere">
                  {{ prikaziNapredneFiltere ? 'Sakrij' : 'Prikaži' }} filtere
                </button>
              </div>
              
              <div *ngIf="prikaziNapredneFiltere" class="napredni-filteri-sadrzaj">
                <div class="row">
                  <!-- Filteri žanrova -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Žanrovi</label>
                    <div class="filter-chips">
                      <span 
                        *ngFor="let zanr of dostupniZanrovi" 
                        class="filter-chip" 
                        [class.aktivno]="izabraniZanrovi.includes(zanr)"
                        (click)="toggleZanr(zanr)">
                        {{ zanr }}
                      </span>
                    </div>
                  </div>
                  
                  <!-- Filteri godina -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Godine</label>
                    <div class="d-flex align-items-center">
                      <select class="form-select me-2" [(ngModel)]="godinaOd" (change)="promenaGodina()">
                        <option [value]="0">Od</option>
                        <option *ngFor="let godina of dostupneGodine" [value]="godina">{{ godina }}</option>
                      </select>
                      <select class="form-select" [(ngModel)]="godinaDo" (change)="promenaGodina()">
                        <option [value]="0">Do</option>
                        <option *ngFor="let godina of dostupneGodine" [value]="godina">{{ godina }}</option>
                      </select>
                    </div>
                  </div>
                  
                  <!-- Filteri režisera -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Režiseri</label>
                    <select class="form-select" [(ngModel)]="izabraniReziser" (change)="promenaRezisera()">
                      <option [value]="''">Svi režiseri</option>
                      <option *ngFor="let reziser of dostupniReziseri" [value]="reziser">{{ reziser }}</option>
                    </select>
                  </div>
                  
                  <!-- Filteri glumaca -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Glumci</label>
                    <select class="form-select" [(ngModel)]="izabraniGlumac" (change)="promenaGlumca()">
                      <option [value]="''">Svi glumci</option>
                      <option *ngFor="let glumac of dostupniGlumci" [value]="glumac">{{ glumac }}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Filteri ocena -->
            <div class="text-center mb-4">
              <h5 class="mb-3 text-uppercase">Filtriraj po oceni</h5>
              <div class="dugmad-filtera">
                <button 
                  class="btn btn-sm"
                  [class.btn-primary]="izabranaOcena === 0"
                  [class.btn-outline-primary]="izabranaOcena !== 0"
                  (click)="filtrirajPoOceni(0)">
                  Svi filmovi
                </button>
                <button 
                  *ngFor="let ocena of ocene"
                  class="btn btn-sm"
                  [class.btn-primary]="izabranaOcena === ocena"
                  [class.btn-outline-primary]="izabranaOcena !== ocena"
                  (click)="filtrirajPoOceni(ocena)">
                  {{ ocena }} ⭐
                </button>
              </div>
            </div>
            
            <!-- Aktivni filteri -->
            <div *ngIf="imaAktivneFiltere()" class="aktivni-filteri">
              <h6 class="mb-2">Aktivni filteri:</h6>
              <div class="d-flex flex-wrap gap-2">
                <span *ngIf="terminPretrage" class="badge bg-primary">Pretraga: {{ terminPretrage }} <i class="bi bi-x" (click)="ocistiPretragu()"></i></span>
                <span *ngIf="izabranaOcena > 0" class="badge bg-primary">Ocena: {{ izabranaOcena }} ⭐ <i class="bi bi-x" (click)="ocistiOcenu()"></i></span>
                <span *ngFor="let zanr of izabraniZanrovi" class="badge bg-primary">Žanr: {{ zanr }} <i class="bi bi-x" (click)="ukloniZanr(zanr)"></i></span>
                <span *ngIf="godinaOd > 0 || godinaDo > 0" class="badge bg-primary">Godine: {{ godinaOd || 'Sve' }} - {{ godinaDo || 'Sve' }} <i class="bi bi-x" (click)="ocistiGodine()"></i></span>
                <span *ngIf="izabraniReziser" class="badge bg-primary">Režiser: {{ izabraniReziser }} <i class="bi bi-x" (click)="ocistiRezisera()"></i></span>
                <span *ngIf="izabraniGlumac" class="badge bg-primary">Glumac: {{ izabraniGlumac }} <i class="bi bi-x" (click)="ocistiGlumca()"></i></span>
                <button class="btn btn-sm btn-outline-danger ms-auto" (click)="resetujSveFiltere()">Resetuj sve filtere</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .sekcija-filtera {
      padding: 20px 0;
      background-color: var(--karta-pozadina);
      border-bottom: 1px solid var(--granica-boja);
    }
    
    .kontejner-pretrage {
      max-width: 600px;
      margin: 0 auto;
    }
    
    .ikona-pretrage {
      position: absolute;
      left: 15px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 18px;
    }
    
    .unos-pretrage {
      width: 100%;
      padding: 12px 20px 12px 45px;
      border-radius: 30px;
      border: 1px solid var(--granica-boja);
      font-size: 16px;
      transition: all 0.3s ease;
    }
    
    .unos-pretrage:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(var(--primary-rgb), 0.25);
      border-color: var(--primary-color);
    }
    
    .dugmad-filtera {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    
    .filter-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    
    .filter-chip {
      display: inline-block;
      padding: 6px 12px;
      background-color: #f0f0f0;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .filter-chip:hover {
      background-color: #e0e0e0;
    }
    
    .filter-chip.aktivno {
      background-color: var(--primary-color);
      color: white;
    }
    
    .napredni-filteri-sadrzaj {
      padding: 15px;
      background-color: rgba(255, 255, 255, 0.5);
      border-radius: 8px;
      margin-top: 10px;
    }
    
    .aktivni-filteri {
      padding: 10px 15px;
      background-color: rgba(255, 255, 255, 0.5);
      border-radius: 8px;
    }
    
    .badge i {
      cursor: pointer;
      margin-left: 5px;
    }
  `]
})
export class FilterFilmovaKomponenta implements OnInit {
  @Output() promenaFiltera = new EventEmitter<{
    ocena: number, 
    pretraga: string,
    zanrovi: string[],
    godinaOd: number,
    godinaDo: number,
    reziser: string,
    glumac: string
  }>();
  
  // Osnovni filteri
  ocene = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
  izabranaOcena = 0;
  terminPretrage = '';
  
  // Napredni filteri
  prikaziNapredneFiltere = false;
  dostupniZanrovi: string[] = [];
  izabraniZanrovi: string[] = [];
  dostupneGodine: number[] = [];
  godinaOd = 0;
  godinaDo = 0;
  dostupniReziseri: string[] = [];
  izabraniReziser = '';
  dostupniGlumci: string[] = [];
  izabraniGlumac = '';
  
  constructor(private filmServis: FilmServis) {}
  
  ngOnInit(): void {
    this.ucitajDostupneFiltere();
  }
  
  // Učitavanje dostupnih opcija za filtere
  private ucitajDostupneFiltere(): void {
    this.filmServis.dohvatiFilmove().subscribe((filmovi: Film[]) => {
      // Izdvajanje jedinstvenih žanrova
      const zanrovi = new Set<string>();
      filmovi.forEach((film: Film) => {
        if (film.zanrovi) {
          film.zanrovi.forEach((zanr: string) => zanrovi.add(zanr));
        }
      });
      this.dostupniZanrovi = Array.from(zanrovi).sort();
      
      // Izdvajanje jedinstvenih godina
      const godine = new Set<number>();
      filmovi.forEach((film: Film) => {
        if (film.godina) {
          godine.add(film.godina);
        }
      });
      this.dostupneGodine = Array.from(godine).sort((a, b) => b - a); // Sortiranje od najnovije
      
      // Izdvajanje jedinstvenih režisera
      const reziseri = new Set<string>();
      filmovi.forEach((film: Film) => {
        if (film.reziser) {
          reziseri.add(film.reziser);
        }
      });
      this.dostupniReziseri = Array.from(reziseri).sort();
      
      // Izdvajanje jedinstvenih glumaca
      const glumci = new Set<string>();
      filmovi.forEach((film: Film) => {
        if (film.glumci) {
          film.glumci.forEach((glumac: string) => glumci.add(glumac));
        }
      });
      this.dostupniGlumci = Array.from(glumci).sort();
    });
  }
  
  // Metode za filtriranje
  filtrirajPoOceni(ocena: number): void {
    this.izabranaOcena = ocena;
    this.emitovatFilter();
  }

  promenaTerminaPretrage(): void {
    this.emitovatFilter();
  }
  
  toggleZanr(zanr: string): void {
    const index = this.izabraniZanrovi.indexOf(zanr);
    if (index === -1) {
      this.izabraniZanrovi.push(zanr);
    } else {
      this.izabraniZanrovi.splice(index, 1);
    }
    this.emitovatFilter();
  }
  
  promenaGodina(): void {
    this.emitovatFilter();
  }
  
  promenaRezisera(): void {
    this.emitovatFilter();
  }
  
  promenaGlumca(): void {
    this.emitovatFilter();
  }
  
  // Metode za čišćenje filtera
  ocistiPretragu(): void {
    this.terminPretrage = '';
    this.emitovatFilter();
  }
  
  ocistiOcenu(): void {
    this.izabranaOcena = 0;
    this.emitovatFilter();
  }
  
  ukloniZanr(zanr: string): void {
    const index = this.izabraniZanrovi.indexOf(zanr);
    if (index !== -1) {
      this.izabraniZanrovi.splice(index, 1);
      this.emitovatFilter();
    }
  }
  
  ocistiGodine(): void {
    this.godinaOd = 0;
    this.godinaDo = 0;
    this.emitovatFilter();
  }
  
  ocistiRezisera(): void {
    this.izabraniReziser = '';
    this.emitovatFilter();
  }
  
  ocistiGlumca(): void {
    this.izabraniGlumac = '';
    this.emitovatFilter();
  }
  
  resetujSveFiltere(): void {
    this.terminPretrage = '';
    this.izabranaOcena = 0;
    this.izabraniZanrovi = [];
    this.godinaOd = 0;
    this.godinaDo = 0;
    this.izabraniReziser = '';
    this.izabraniGlumac = '';
    this.emitovatFilter();
  }
  
  // Provera da li ima aktivnih filtera
  imaAktivneFiltere(): boolean {
    return this.terminPretrage !== '' || 
           this.izabranaOcena > 0 || 
           this.izabraniZanrovi.length > 0 || 
           this.godinaOd > 0 || 
           this.godinaDo > 0 || 
           this.izabraniReziser !== '' || 
           this.izabraniGlumac !== '';
  }

  private emitovatFilter(): void {
    this.promenaFiltera.emit({
      ocena: this.izabranaOcena,
      pretraga: this.terminPretrage,
      zanrovi: this.izabraniZanrovi,
      godinaOd: this.godinaOd,
      godinaDo: this.godinaDo,
      reziser: this.izabraniReziser,
      glumac: this.izabraniGlumac
    });
  }
}