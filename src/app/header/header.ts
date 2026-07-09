import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FlipAuthComponent } from '../flip-auth/flip-auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FlipAuthComponent, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {

  menuOpen = false;
  showPopup = false;
  currentAnimal = '';

  // Modal
  showAuthModal = false;

  // User data
  user: any = null;

  // Dropdown
  dropdownOpen = false;

  constructor(private router: Router) {

    // Load saved user
    const savedUser = localStorage.getItem('petoriaUser');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }

    // Listen for authentication updates
    window.addEventListener('user-updated', () => {
      const latest = localStorage.getItem('petoriaUser');
      this.user = latest ? JSON.parse(latest) : null;
    });
  }

  // Mobile menu
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  // ⭐ Popup + theme navigation
  navigateWithPopup(route: string, animal?: string) {

    if (route !== '/auth' && route !== '/flip-auth') {
      this.currentAnimal = animal || 'catsss';
      this.showPopup = true;

      setTimeout(() => (this.showPopup = false), 1200);
    }

    // ⭐ Pass theme to donation page as ?animal=
    if (route === '/donation') {
      this.router.navigate([route], {
        queryParams: { animal: this.currentAnimal }
      });
    } else {
      this.router.navigate([route]);
    }

    this.closeMenu();
  }

  // Modal controls
  openAuthModal() {
    this.showAuthModal = true;
    this.closeMenu();
  }

  closeAuthModal() {
    this.showAuthModal = false;
  }

  // Dropdown
  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  closeDropdown() {
    this.dropdownOpen = false;
  }

  // Profile
  goToProfile() {
    this.router.navigate(['/user-info']);
    this.closeDropdown();
  }

  updateLocation() {
    this.router.navigate(['/user-info']);
    this.closeDropdown();
  }

  // Logout
  logout() {
    localStorage.removeItem('petoriaUser');
    this.user = null;
    this.closeDropdown();
    this.router.navigate(['/auth']);
  }
}
