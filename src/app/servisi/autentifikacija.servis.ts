import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Korisnik } from '../modeli/film.interfejs';

@Injectable({
  providedIn: 'root'
})
export class AutentifikacijaServis {
  private static readonly VALJAN_EMAIL = 'user&#64;gmail.com';
  private static readonly VALJNA_LOZINKA = '123';
  
  private korisnikSubject = new BehaviorSubject<Korisnik | null>(this.dohvatiSacuvanogKorisnika());
  
  constructor() {}

  // Dohvati trenutnog korisnika kao Observable
  dohvatiKorisnika$(): Observable<Korisnik | null> {
    return this.korisnikSubject.asObservable();
  }
  
  // Dohvati trenutnog korisnika direktno
  dohvatiKorisnika(): Korisnik | null {
    return this.korisnikSubject.getValue();
  }

  // Prijavi korisnika
  prijaviKorisnika(email: string, lozinka: string): boolean {
    if (email === AutentifikacijaServis.VALJAN_EMAIL && lozinka === AutentifikacijaServis.VALJNA_LOZINKA) {
      const korisnik: Korisnik = { email, prijavljen: true };
      localStorage.setItem('korisnik', JSON.stringify(korisnik));
      this.korisnikSubject.next(korisnik);
      return true;
    }
    return false;
  }

  // Odjavi korisnika
  odjaviKorisnika(): void {
    localStorage.removeItem('korisnik');
    this.korisnikSubject.next(null);
  }

  // Proveri da li je korisnik prijavljen
  daLiJePrijavljen(): boolean {
    const korisnik = this.dohvatiSacuvanogKorisnika();
    return korisnik?.prijavljen || false;
  }

  // Privatna metoda za dohvatanje sačuvanog korisnika
  private dohvatiSacuvanogKorisnika(): Korisnik | null {
    const sacuvani = localStorage.getItem('korisnik');
    return sacuvani ? JSON.parse(sacuvani) : null;
  }
}