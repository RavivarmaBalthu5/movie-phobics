import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { AuthResponse, AuthService } from '../../services/auth.service';
import { SessionService } from '../../services/session.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule],
  template: `
    <form (ngSubmit)="handleSubmit()" class="auth-form">
      <h2>Create your account</h2>
      <p class="auth-form-copy">A few details and you're ready to explore.</p>
      <div *ngIf="error" class="error" role="alert">{{ error }}</div>
      <div *ngIf="success" class="success" role="status">{{ success }}</div>
      <label class="auth-field" for="signup-name">
        <span>Your name</span>
        <input
          id="signup-name"
          type="text"
          [(ngModel)]="formData.name"
          name="name"
          placeholder="Name"
          autocomplete="name"
          required
        />
      </label>
      <label class="auth-field" for="signup-email">
        <span>Email address</span>
        <input
          id="signup-email"
          type="email"
          [(ngModel)]="formData.email"
          name="email"
          placeholder="you@example.com"
          autocomplete="email"
          required
          pattern="^[^@\s]+@[^@\s]+\.[^@\s]+$"
        />
      </label>
      <div *ngIf="emailError" class="error">{{ emailError }}</div>
      <div class="auth-field">
        <label for="signup-password">Password</label>
        <div class="password-input-wrapper">
          <input
            id="signup-password"
            [type]="showPassword ? 'text' : 'password'"
            [(ngModel)]="formData.password"
            name="password"
            placeholder="Create a password"
            autocomplete="new-password"
            required
          />
          <button
            type="button"
            class="password-toggle-btn"
            (click)="togglePasswordVisibility()"
            [attr.aria-label]="showPassword ? 'Hide password' : 'Show password'"
            [attr.title]="showPassword ? 'Hide password' : 'Show password'"
          >
            <fa-icon [icon]="showPassword ? faEyeSlash : faEye" />
          </button>
        </div>
      </div>
      <div class="password-rules">
        <small [class.valid]="passwordRules.minLength">
          Minimum 8 characters
        </small>
        <small [class.valid]="passwordRules.hasUppercase">
          At least one uppercase letter
        </small>
        <small [class.valid]="passwordRules.hasNumber">
          At least one number
        </small>
        <small [class.valid]="passwordRules.hasSpecialChar">
          At least one special character
        </small>
      </div>
      <button type="submit" [disabled]="!isPasswordValid">Sign Up</button>
    </form>
  `
})
export class SignupComponent {
  formData = { name: '', email: '', password: '' };
  readonly faEye = faEye;
  readonly faEyeSlash = faEyeSlash;
  error = '';
  success = '';
  emailError = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private sessionService: SessionService,
    private router: Router
  ) {}

  passwordRules = {
    minLength: false,
    hasUppercase: false,
    hasNumber: false,
    hasSpecialChar: false
  };

  get isPasswordValid(): boolean {
    return Object.values(this.passwordRules).every((rule) => rule);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // ...existing code...

  ngDoCheck(): void {
    this.updatePasswordRules();
    this.validateEmail();
  }

  private validateEmail(): void {
    if (!this.formData.email) {
      this.emailError = '';
      return;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(this.formData.email)) {
      this.emailError = 'Please enter a valid email address (e.g., example@domain.com).';
    } else {
      this.emailError = '';
    }
  }

  // ...existing code...

  private updatePasswordRules(): void {
    this.passwordRules.minLength = this.formData.password.length >= 8;
    this.passwordRules.hasUppercase = /[A-Z]/.test(this.formData.password);
    this.passwordRules.hasNumber = /[0-9]/.test(this.formData.password);
    this.passwordRules.hasSpecialChar = /[^A-Za-z0-9]/.test(this.formData.password);
  }

  handleSubmit(): void {
    this.error = '';
    this.success = '';

    if (!this.formData.name || !this.formData.email || !this.formData.password) {
      this.error = 'All fields are required.';
      return;
    }

    if (!this.isPasswordValid) {
      this.error = 'Password does not meet all the requirements.';
      return;
    }

    this.authService.auth('signup', this.formData.email, this.formData.password, this.formData.name)
      .subscribe({
        next: (response: AuthResponse) => {
          if (response.status === 200) {
            this.success = 'Signup successful! Please log in.';
            this.sessionService.setUser({
              email: this.formData.email,
              name: this.formData.name,
              loginTime: Date.now()
            });
            setTimeout(() => {
              this.router.navigate(['/movies']);
            }, 500);
          } else {
            this.error = response.data || 'Signup failed';
          }
        },
        error: (error: unknown) => {
          this.error = 'An error occurred. Please try again later.';
          console.error('Signup error:', error);
        }
      });
  }
}

