import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';

@Component({
  selector: 'app-prijava',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="kontejner-prijave">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-6 col-lg-5">
            <div class="karta-prijave">
              <div class="karta-zaglavlje text-center py-4">
                <h2 class="mb-0">🎭 Studentski Cinema</h2>
                <p class="mb-0 mt-2">Prijavite se na svoj nalog</p>
              </div>
              <div class="karta-telo p-4">
                <form (ngSubmit)="posaljiFormu()" #formaPrijave="ngForm">
                  <div class="mb-4">
                    <label for="email" class="form-label">📧 Email adresa</label>
                    <input 
                      type="email" 
                      class="form-control form-control-lg" 
                      id="email"
                      [(ngModel)]="email" 
                      name="email"
                      required 
                      placeholder="user&#64;gmail.com">
                  </div>
                  
                  <div class="mb-4">
                    <label for="password" class="form-label">🔒 Lozinka</label>
                    <input 
                      type="password" 
                      class="form-control form-control-lg" 
                      id="password"
                      [(ngModel)]="lozinka" 
                      name="password"
                      required 
                      placeholder="Unesite lozinku">
                  </div>
                  
                  <div class="alert alert-danger" *ngIf="porukuGreske">
                    <strong>Greška:</strong> {{ porukuGreske }}
                  </div>
                  
                  <div class="d-grid mb-4">
                    <button 
                      type="submit" 
                      class="btn btn-primary btn-lg"
                      [disabled]="!formaPrijave.form.valid">
                      Prijavite se
                    </button>
                  </div>
                </form>
                
                <hr class="my-4">
                
                <div class="text-center">
                  <h6 class="mb-3">🎟️ Demo pristupni podaci</h6>
                  <div class="karta bg-dark border-secondary mb-3">
                    <div class="karta-telo py-3">
                      <p class="small mb-2">
                        <strong>Email:</strong> user&#64;gmail.com<br>
                        <strong>Lozinka:</strong> 123
                      </p>
                    </div>
                  </div>
                  <button 
                    class="btn btn-outline-secondary"
                    (click)="popuniDemoPodatke()">
                    Koristi demo podatke
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PrijavaKomponenta {
  email = '';
  lozinka = '';
  porukuGreske = '';

  constructor(
    private autentifikacijaServis: AutentifikacijaServis,
    private router: Router
  ) {}

  posaljiFormu(): void {
    this.porukuGreske = '';
    
    if (this.autentifikacijaServis.prijaviKorisnika(this.email, this.lozinka)) {
      this.router.navigate(['/']);
    } else {
      this.porukuGreske = 'Neispravni pristupni podaci. Molimo pokušajte sa demo podacima.';
    }
  }

  popuniDemoPodatke(): void {
    this.email = 'user&#64;gmail.com';
    this.lozinka = '123';
    this.porukuGreske = '';
  }
}