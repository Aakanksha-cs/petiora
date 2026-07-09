import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-flip-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './flip-auth.html',
  styleUrls: ['./flip-auth.css']
})
export class FlipAuthComponent {
  @Output() closeAuth = new EventEmitter<void>();

  isFlipped = false;

  // LOGIN
  loginEmail = '';
  loginPassword = '';

  // SIGNUP
  signupName = '';
  signupEmail = '';
  signupPassword = '';
  signupPhone = '';
  signupRole = 'Volunteer';
  signupPetPref = 'Both';
  signupCity = '';
  signupBio = '';

  saving = false;

  private BASE_URL = 'http://localhost:8080/api/auth';

  constructor(private router: Router, private http: HttpClient) {}

  toggle() {
    this.isFlipped = !this.isFlipped;
  }

  private finishLogin(user: any) {
    localStorage.setItem('petoriaUser', JSON.stringify(user));
    window.dispatchEvent(new Event('user-updated'));
    this.closeAuth.emit();
    this.router.navigate(['/user-info']);
  }

  signup() {
    if (!this.signupName.trim() || !this.signupEmail.trim() || !this.signupPassword) {
      alert('Please fill name, email and password.');
      return;
    }

    this.saving = true;

    const body = {
      name: this.signupName.trim(),
      email: this.signupEmail.toLowerCase().trim(),
      password: this.signupPassword,
      phone: this.signupPhone.trim() || null,
      role: this.signupRole,
      petPreference: this.signupPetPref,
      city: this.signupCity.trim() || null,
      bio: this.signupBio.trim() || null
    };

    console.log('Sending signup:', body);

    this.http.post(`${this.BASE_URL}/signup`, body).subscribe({
      next: (res: any) => {
        this.saving = false;
        if (res.success) {
          alert("Account created! Please verify email or login.");
          this.finishLogin(res.user);
        } else {
          alert(res.message || "Signup failed.");
        }
      },
      error: err => {
        this.saving = false;
        alert("Error during signup.");
        console.error(err);
      }
    });
  }

  login() {
    if (!this.loginEmail.trim() || !this.loginPassword.trim()) {
      alert("Enter email & password.");
      return;
    }

    const body = {
      email: this.loginEmail.toLowerCase().trim(),
      password: this.loginPassword
    };

    console.log('Sending login:', body);

    this.http.post(`${this.BASE_URL}/login`, body).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.finishLogin(res.user);
        } else {
          alert(res.message || "Invalid email or password.");
        }
      },
      error: err => {
        alert("Login error.");
        console.error(err);
      }
    });
  }
}
