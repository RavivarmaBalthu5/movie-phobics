import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login.component';
import { SignupComponent } from './signup.component';
import { SessionService } from '../../services/session.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule, LoginComponent, SignupComponent],
  template: `
    <main class="auth-container">
      <section class="auth-story" aria-labelledby="auth-story-title">
        <p class="eyebrow">WELCOME TO MOVIE PHOBICS</p>
        <h1 id="auth-story-title">Make room for <span>great stories.</span></h1>
        <p class="auth-story-copy">
          Find your next favorite, explore the moments that make it memorable, and make movie
          night feel like an occasion.
        </p>
        <div class="auth-highlights" aria-label="What you can do">
          <span><span class="highlight-dot"></span>Explore a world of movies</span>
          <span><span class="highlight-dot"></span>Watch trailers and favorite scenes</span>
        </div>
      </section>

      <section class="auth-panel" aria-label="Account access">
        <app-login *ngIf="isLogin" />
        <app-signup *ngIf="!isLogin" />
        <p class="toggle-text">
          {{ isLogin ? "Don't have an account?" : 'Already have an account?' }}
          <button type="button" (click)="toggleMode()" class="toggle-btn">
            {{ isLogin ? 'Sign up' : 'Log in' }}
          </button>
        </p>
      </section>
    </main>
  `
})
export class AuthPageComponent implements OnInit {
  isLogin = true;

  constructor(private sessionService: SessionService, private router: Router) {}

  ngOnInit(): void {
    if (this.sessionService.isLoggedIn()) {
      this.router.navigate(['/movies']);
    }
  }

  toggleMode(): void {
    this.isLogin = !this.isLogin;
  }
}

