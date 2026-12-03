import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faSearch,
  faUserCircle,
  faEnvelope,
  faUser,
  faSignOutAlt
} from '@fortawesome/free-solid-svg-icons';
import { SessionService, UserSession } from '../../services/session.service';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule, RouterModule],
  template: `
    <header class="header">
      <button
        type="button"
        class="header-content"
        aria-label="Movie Phobics home"
        (click)="onTitleClick()"
      >
        <img src="assets/movie-phobics-mark.svg" alt="" class="logo" aria-hidden="true" />
        <h2>MOVIE <span>PHOBICS</span></h2>
      </button>
      <div *ngIf="showHeaderActions" class="header-right">
        <button
          type="button"
          class="header-icon-button"
          aria-label="Search movies"
          [disabled]="!isHomePage"
          (click)="toggleSearch()"
        >
          <fa-icon [icon]="faSearch" />
        </button>
        <button
          type="button"
          class="header-icon-button"
          aria-label="Account menu"
          [attr.aria-expanded]="showProfileMenu"
          (click)="toggleProfileMenu()"
        >
          <fa-icon [icon]="faUserCircle" />
        </button>
        <div *ngIf="showProfileMenu && user" class="profile-menu">
          <div class="profile-item">
            <fa-icon [icon]="faEnvelope" class="profile-icon" />
            <span>{{ user.email }}</span>
          </div>
          <div class="profile-item">
            <fa-icon [icon]="faUser" class="profile-icon" />
            <span>{{ user.name || 'User' }}</span>
          </div>
          <button type="button" class="profile-item logout" (click)="logout()">
            <fa-icon [icon]="faSignOutAlt" class="profile-icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent implements OnInit {
  user: UserSession | null = null;
  showProfileMenu = false;
  isHomePage = false;

  faSearch = faSearch;
  faUserCircle = faUserCircle;
  faEnvelope = faEnvelope;
  faUser = faUser;
  faSignOutAlt = faSignOutAlt;

  constructor(
    private sessionService: SessionService,
    private searchService: SearchService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.updateRouteState();

    this.sessionService.user$.subscribe((user) => {
      this.user = user;
      if (!user) {
        this.showProfileMenu = false;
      }
    });

    this.router.events.subscribe(() => {
      this.updateRouteState();
      this.showProfileMenu = false;
    });
  }

  get showHeaderActions(): boolean {
    return this.router.url !== '/';
  }

  private updateRouteState(): void {
    this.isHomePage = this.router.url === '/movies';
  }

  toggleSearch(): void {
    this.searchService.toggleSearchVisibility();
  }

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  logout(): void {
    this.sessionService.clearSession();
    this.router.navigate(['/']);
  }

  onTitleClick(): void {
    this.searchService.setSearchQuery('');
    this.router.navigate([this.user ? '/movies' : '/']);
  }
}

