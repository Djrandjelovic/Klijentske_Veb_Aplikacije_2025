import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-o-nama',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding-top: 90px;">
      <!-- Sekcija heroja -->
      <section class="py-5 pozadina-gradijent">
        <div class="container">
          <div class="row">
            <div class="col-lg-8 mx-auto text-center text-white">
              <h1 class="naslov-veliki mb-4">🎭 O Studentski Cinema platformi</h1>
              <p class="lead">
                Vaš ultimativni vodič kroz svet filma - otkrijte, sačuvajte i uživajte
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Glavni sadržaj -->
      <section class="py-5">
        <div class="container">
          <div class="row mb-5">
            <div class="col-lg-6 mb-4">
              <div class="karta h-100">
                <div class="karta-telo p-4">
                  <div class="mb-3" style="font-size: 3.5rem;">🎯</div>
                  <h4 class="karta-naslov">Naša misija</h4>
                  <p class="karta-tekst">
                    Studentski Cinema je kreiran da pomogne ljubiteljima filma da otkriju, istražuju i 
                    čuvaju svoje omiljene filmove. Pružamo besprekorno iskustvo za pregledanje 
                    kurirane kolekcije filmova u digitalnom okruženju.
                  </p>
                </div>
              </div>
            </div>
            
            <div class="col-lg-6 mb-4">
              <div class="karta h-100">
                <div class="karta-telo p-4">
                  <div class="mb-3" style="font-size: 3.5rem;">✨</div>
                  <h4 class="karta-naslov">Funkcionalnosti</h4>
                  <ul class="karta-tekst">
                    <li>Pregledanje obimne kolekcije filmova</li>
                    <li>Filtriranje po ocenama i napredna pretraga</li>
                    <li>Čuvanje omiljenih filmova u ličnoj kolekciji</li>
                    <li>Detaljne informacije o filmovima i glumcima</li>
                    <li>Responzivni dizajn za sve uređaje</li>
                    <li>Moderni i elegantan bioskopski interfejs</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          
          <!-- Sekcija lokacije -->
          <div class="row">
            <div class="col-12">
              <div class="karta">
                <div class="karta-telo p-4">
                  <div class="text-center mb-4">
                    <div style="font-size: 3.5rem;">📍</div>
                    <h4 class="karta-naslov">Naša lokacija - Niš, Srbija</h4>
                    <p class="text-muted">
                      Ponosno predstavljamo Studentski Cinema iz srca Srbije
                    </p>
                  </div>
                  
                  <div class="ratio ratio-16x9 mb-4">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46449.85081362154!2d21.869501948749476!3d43.32085631015082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4755b0fdffc80759%3A0x73218c96c58c9b35!2sNi%C5%A1%2C%20Serbia!5e0!3m2!1sen!2sus!4v1701123456789!5m2!1sen!2sus"
                      style="border:0; border-radius: var(--zaobljenje);" 
                      allowfullscreen="" 
                      loading="lazy" 
                      referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                  </div>
                  
                  <div class="text-center">
                    <p class="text-muted mb-0">
                      Niš je predivan grad u Srbiji, poznat po svojoj bogatoj istoriji i kulturnom nasleđu. 
                      Odavde šaljemo našu ljubav prema filmu u ceo svet! 🇷🇸
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class ONamaKomponenta {}