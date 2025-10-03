import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AutentifikacijaServis } from '../../servisi/autentifikacija.servis';
import { Korisnik } from '../../modeli/film.interfejs';
import { Subscription } from 'rxjs';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-zaglavlje',
  standalone: true,
  imports: [CommonModule, RouterModule],
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0,
        transform: 'translateY(-10px)'
      })),
      transition('void <=> *', [
        animate('300ms ease-in-out')
      ])
    ]),
    trigger('slideIn', [
      state('void', style({
        transform: 'translateX(20px)',
        opacity: 0
      })),
      transition('void => *', [
        animate('400ms 100ms ease-out')
      ])
    ])
  ],
  template: `
    <header class="header-wrapper" [class.scrolled]="scrolled">
      <!-- Top notification bar -->
      <div class="notification-bar">
        <div class="container">
          <div class="d-flex justify-content-between align-items-center">
            <div class="notification-message">
              <i class="bi bi-megaphone-fill me-2"></i> Studentski popust: 30% na sve projekcije od ponedeljka do četvrtka!
            </div>
            <div class="social-icons d-none d-md-flex">
              <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-tiktok"></i></a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Main navbar -->
      <nav class="navbar navbar-expand-lg main-nav">
        <div class="container">
          <!-- Logo area with student badge -->
          <div class="logo-container">
            <a class="navbar-brand" routerLink="/">
              <div class="logo-wrapper">
                <i class="bi bi-film brand-icon"></i>
                <div class="brand-text-container">
                  <span class="brand-text">Studentski Cinema</span>
                  <span class="brand-tagline">Film. Zabava. Edukacija.</span>
                </div>
              </div>
            </a>
            <div class="student-badge d-none d-lg-flex">
              <i class="bi bi-mortarboard-fill"></i>
              <span>Student Friendly</span>
            </div>
          </div>
          
          <!-- Mobile toggle button -->
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i class="bi bi-list"></i>
          </button>
          
          <!-- Navigation links -->
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                  <i class="bi bi-house-door-fill"></i> Početna
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/filmovi" routerLinkActive="active">
                  <i class="bi bi-film"></i> Repertoar
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/student-zone" routerLinkActive="active">
                  <i class="bi bi-mortarboard"></i> Student Zona
                </a>
              </li>
              <li class="nav-item dropdown">
                <a 
                  class="nav-link dropdown-toggle" 
                  href="#" 
                  id="navbarDropdownInfo" 
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <i class="bi bi-info-circle"></i> Info
                </a>
                <ul class="dropdown-menu" aria-labelledby="navbarDropdownInfo">
                  <li>
                    <a class="dropdown-item" routerLink="/o-nama" routerLinkActive="active">
                      <i class="bi bi-building"></i> O nama
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" routerLink="/kontakt" routerLinkActive="active">
                      <i class="bi bi-envelope"></i> Kontakt
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" routerLink="/faq" routerLinkActive="active">
                      <i class="bi bi-question-circle"></i> FAQ
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" routerLink="/dogadjaji" routerLinkActive="active">
                      <i class="bi bi-calendar-event"></i> Događaji
                    </a>
                  </li>
                </ul>
              </li>
              
              <!-- Search button -->
              <li class="nav-item d-none d-lg-block">
                <a class="nav-link search-btn" (click)="toggleSearch()">
                  <i class="bi bi-search"></i>
                </a>
              </li>
              
              <!-- Login/Register button for non-authenticated users -->
              <li class="nav-item" *ngIf="!korisnik">
                <a class="nav-link login-btn ms-2" routerLink="/prijava">
                  <i class="bi bi-person"></i> Prijava / Registracija
                </a>
              </li>
              
              <!-- User menu for authenticated users -->
              <li class="nav-item dropdown" *ngIf="korisnik">
                <a
                  class="nav-link dropdown-toggle user-menu"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div class="user-avatar">
                    <i class="bi bi-person-circle"></i>
                  </div>
                  <span class="d-none d-sm-inline ms-2">{{ prikaziEmail() }}</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li class="dropdown-header">
                    <span>Moj nalog</span>
                  </li>
                  <li>
                    <a class="dropdown-item" routerLink="/profil">
                      <i class="bi bi-person"></i> Moj profil
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" routerLink="/sacuvani-filmovi">
                      <i class="bi bi-bookmark-heart"></i> Moja kolekcija
                      <span class="badge rounded-pill bg-primary ms-2 pulse-badge">3</span>
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" routerLink="/moje-karte">
                      <i class="bi bi-ticket-perforated"></i> Moje karte
                    </a>
                  </li>
                  <li><hr class="dropdown-divider" /></li>
                  <li>
                    <a class="dropdown-item" href="#" (click)="odjava()">
                      <i class="bi bi-box-arrow-right"></i> Odjava
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      
      <!-- Search overlay -->
      <div class="search-overlay" [class.active]="searchActive">
        <div class="container">
          <div class="search-container">
            <input type="text" class="search-input" placeholder="Pretraži filmove, događaje..." autofocus>
            <button class="search-close" (click)="toggleSearch()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    /* General Header Styles */
    .header-wrapper {
      position: sticky;
      top: 0;
      z-index: 1000;
      transition: all 0.3s ease;
    }
    
    .header-wrapper.scrolled .notification-bar {
      height: 0;
      padding: 0;
      overflow: hidden;
    }
    
    .header-wrapper.scrolled .main-nav {
      padding: 0.6rem 0;
      background: rgba(10, 10, 20, 0.98);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
    }
    
    /* Notification Bar */
    .notification-bar {
      background: linear-gradient(90deg, #2196F3, #00BCD4);
      color: white;
      padding: 8px 0;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }
    
    .notification-message {
      font-weight: 600;
      letter-spacing: 0.3px;
    }
    
    .social-icons {
      display: flex;
      gap: 15px;
    }
    
    .social-icon {
      color: white;
      opacity: 0.9;
      transition: all 0.3s ease;
    }
    
    .social-icon:hover {
      opacity: 1;
      transform: translateY(-3px);
    }
    
    /* Main Navigation */
    .main-nav {
      background-color: rgba(18, 18, 32, 0.95);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      padding: 15px 0;
      transition: all 0.3s ease;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    /* Logo Container */
    .logo-container {
      display: flex;
      align-items: center;
    }
    
    .navbar-brand {
      padding: 0;
      margin-right: 1.5rem;
    }
    
    .logo-wrapper {
      display: flex;
      align-items: center;
    }
    
    .brand-text-container {
      display: flex;
      flex-direction: column;
    }
    
    .brand-icon {
      font-size: 2.2rem;
      margin-right: 12px;
      color: #2196F3;
      filter: drop-shadow(0 0 8px rgba(33, 150, 243, 0.5));
      transition: all 0.5s ease;
    }
    
    .navbar-brand:hover .brand-icon {
      transform: rotate(-10deg) scale(1.1);
      filter: drop-shadow(0 0 12px rgba(33, 150, 243, 0.7));
    }
    
    .brand-text {
      font-weight: 800;
      font-size: 1.4rem;
      letter-spacing: 0.5px;
      background: linear-gradient(45deg, #2196F3, #00BCD4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: -2px;
    }
    
    .brand-tagline {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.7);
      letter-spacing: 1px;
      text-transform: uppercase;
      font-weight: 500;
    }
    
    /* Student Badge */
    .student-badge {
      display: flex;
      align-items: center;
      background: rgba(0, 188, 212, 0.15);
      border: 1px solid rgba(0, 188, 212, 0.3);
      border-radius: 30px;
      padding: 5px 12px;
      font-size: 0.8rem;
      color: #00BCD4;
      font-weight: 600;
      gap: 6px;
      margin-left: 10px;
      transition: all 0.3s ease;
    }
    
    .student-badge:hover {
      background: rgba(0, 188, 212, 0.25);
      transform: translateY(-2px);
    }
    
    /* Navigation Links */
    .navbar-nav {
      gap: 5px;
    }
    
    .navbar-nav .nav-link {
      color: rgba(255, 255, 255, 0.85);
      font-weight: 600;
      padding: 8px 16px;
      border-radius: 12px;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .navbar-nav .nav-link i {
      font-size: 1.1rem;
      transition: transform 0.3s ease;
    }
    
    .navbar-nav .nav-link:hover i {
      transform: translateY(-3px);
    }
    
    .navbar-nav .nav-link::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.08);
      z-index: -1;
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.4s ease;
      border-radius: 12px;
    }
    
    .navbar-nav .nav-link:hover {
      color: white;
      transform: translateY(-3px);
    }
    
    .navbar-nav .nav-link:hover::before {
      transform: scaleX(1);
      transform-origin: left;
    }
    
    .navbar-nav .nav-link.active {
      color: white;
      background: linear-gradient(45deg, #2196F3, #00BCD4);
      box-shadow: 0 4px 20px rgba(33, 150, 243, 0.3);
      transform: translateY(-2px);
    }
    
    /* Search Button */
    .search-btn {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      cursor: pointer;
      margin-left: 5px;
      transition: all 0.3s ease;
    }
    
    .search-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateY(-3px);
    }
    
    .search-btn i {
      font-size: 1.2rem;
    }
    
    /* Login Button */
    .login-btn {
      background: linear-gradient(45deg, #2196F3, #00BCD4);
      color: white !important;
      border-radius: 30px !important;
      padding: 8px 24px !important;
      box-shadow: 0 4px 20px rgba(33, 150, 243, 0.3);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
      z-index: 1;
      margin-left: 10px;
    }
    
    .login-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(45deg, #00BCD4, #2196F3);
      transition: left 0.4s ease;
      z-index: -1;
    }
    
    .login-btn:hover::before {
      left: 0;
    }
    
    .login-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(33, 150, 243, 0.5);
    }
    
    /* User Menu */
    .user-menu {
      background-color: rgba(255, 255, 255, 0.08);
      border-radius: 30px;
      padding: 8px 15px !important;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease;
    }
    
    .user-menu:hover {
      background-color: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
    }
    
    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(45deg, #2196F3, #00BCD4);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
    }
    
    .user-info {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    
    .user-name {
      font-size: 0.9rem;
      font-weight: 600;
    }
    
    .user-role {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.6);
    }
    
    /* Dropdown Menu */
    .dropdown-menu {
      background-color: rgba(25, 25, 40, 0.98);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
      padding: 0.8rem;
      margin-top: 0.8rem;
      min-width: 240px;
      transform-origin: top right;
      animation: dropdownFade 0.3s ease;
    }
    
    .dropdown-header {
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 10px 20px;
      font-weight: 600;
    }
    
    @keyframes dropdownFade {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .dropdown-item {
      color: rgba(255, 255, 255, 0.85);
      padding: 10px 20px;
      transition: all 0.25s ease;
      border-radius: 8px;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .dropdown-item:hover {
      background-color: rgba(255, 255, 255, 0.1);
      color: white;
      transform: translateX(5px);
    }
    
    .dropdown-item i {
      font-size: 1.1rem;
      color: rgba(255, 255, 255, 0.7);
      transition: all 0.25s ease;
    }
    
    .dropdown-item:hover i {
      color: #00BCD4;
    }
    
    .dropdown-divider {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      margin: 0.5rem 0;
    }
    
    /* Badge */
    .badge {
      background: linear-gradient(45deg, #2196F3, #00BCD4);
      font-weight: 500;
      font-size: 0.7rem;
      padding: 0.35em 0.65em;
    }
    
    .pulse-badge {
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(33, 150, 243, 0.4); }
      70% { box-shadow: 0 0 0 6px rgba(33, 150, 243, 0); }
      100% { box-shadow: 0 0 0 0 rgba(33, 150, 243, 0); }
    }
    
    /* Search Overlay */
    .search-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 0;
      background: rgba(10, 10, 20, 0.98);
      z-index: 2000;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease, visibility 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    .search-overlay.active {
      height: 100%;
      opacity: 1;
      visibility: visible;
    }
    
    .search-container {
      width: 100%;
      max-width: 700px;
      position: relative;
    }
    
    .search-input {
      width: 100%;
      background: rgba(255, 255, 255, 0.1);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 50px;
      padding: 15px 60px 15px 25px;
      font-size: 1.2rem;
      color: white;
      transition: all 0.3s ease;
    }
    
    .search-input:focus {
      outline: none;
      border-color: #2196F3;
      box-shadow: 0 0 0 5px rgba(33, 150, 243, 0.3);
    }
    
    .search-close {
      position: absolute;
      right: 15px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .search-close:hover {
      color: #00BCD4;
      transform: translateY(-50%) rotate(90deg);
    }
    
    /* Mobile Navbar Toggler */
    .navbar-toggler {
      border: none;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 0.6rem;
      transition: all 0.3s ease;
      color: white;
      font-size: 1.5rem;
    }
    
    .navbar-toggler:focus {
      box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.3);
      outline: none;
    }
    
    /* Responsive Styles */
    @media (max-width: 992px) {
      .navbar-collapse {
        background-color: rgba(18, 18, 32, 0.98);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border-radius: 16px;
        padding: 1.5rem;
        margin-top: 1rem;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        border: 1px solid rgba(255, 255, 255, 0.08);
        animation: slideDown 0.4s ease-out forwards;
      }
      
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .navbar-nav .nav-link {
        margin: 8px 0;
        padding: 12px 20px;
      }
      
      .login-btn {
        margin-top: 12px;
        margin-left: 0;
        display: inline-block;
        text-align: center;
        width: 100%;
      }
      
      .brand-tagline {
        display: none;
      }
      
      .brand-text {
        font-size: 1.2rem;
      }
      
      .brand-icon {
        font-size: 1.8rem;
      }
    }
    
    /* Search Active Body Style */
    :host-context(body.search-active) {
      overflow: hidden;
    }
  `]
})
export class ZaglavljeKomponenta implements OnInit, OnDestroy {
  korisnik: Korisnik | null = null;
  private pretplata: Subscription = new Subscription();
  public scrolled = false;
  public searchActive = false;

  constructor(
    private autentifikacijaServis: AutentifikacijaServis,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.pretplata.add(
      this.autentifikacijaServis.dohvatiKorisnika$().subscribe(korisnik => {
        this.korisnik = korisnik;
      })
    );
    
    // Check initial scroll position
    this.checkScroll();
  }
  
  @HostListener('window:scroll', [])
  checkScroll() {
    this.scrolled = window.scrollY > 50;
  }

  ngOnDestroy(): void {
    this.pretplata.unsubscribe();
  }

  odjava(): void {
    // Prevent default event behavior if needed
    this.autentifikacijaServis.odjaviKorisnika();
    this.router.navigate(['/']);
  }

  toggleSearch(): void {
    this.searchActive = !this.searchActive;
    
    // When search is active, add a class to the body to prevent scrolling
    if (this.searchActive) {
      document.body.classList.add('search-active');
    } else {
      document.body.classList.remove('search-active');
    }
  }
  
  prikaziEmail(): string {
    return this.korisnik ? this.korisnik.email : '';
  }
}