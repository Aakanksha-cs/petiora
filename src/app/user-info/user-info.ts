import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-info.html',
  styleUrls: ['./user-info.css']
})
export class UserInfoComponent {
  user: any = null;
  editMode = false;

  // editable copies
  editName = '';
  editPhone = '';
  editCity = '';
  editBio = '';
  editPetPref = '';
  editRole = '';

  constructor(private router: Router) {
    const saved = localStorage.getItem('petoriaUser');
    if (saved) {
      this.user = JSON.parse(saved);
      this.prepareEdit();
    } else {
      // no user, go to auth
      this.router.navigate(['/auth']);
    }
  }

  prepareEdit() {
    if (!this.user) return;
    this.editName = this.user.name || '';
    this.editPhone = this.user.phone || '';
    this.editCity = this.user.city || '';
    this.editBio = this.user.bio || '';
    this.editPetPref = this.user.petPreference || 'Both';
    this.editRole = this.user.role || 'Member';
  }

  saveChanges() {
    if (!this.user) return;
    this.user.name = this.editName.trim();
    this.user.phone = this.editPhone.trim();
    this.user.city = this.editCity.trim();
    this.user.bio = this.editBio.trim();
    this.user.petPreference = this.editPetPref;
    this.user.role = this.editRole;
    localStorage.setItem('petoriaUser', JSON.stringify(this.user));
    this.editMode = false;
    alert('Profile updated');
  }

  logout() {
    // KEEP data but just navigate to auth; if you want to remove, uncomment:
    // localStorage.removeItem('petoriaUser');
    this.router.navigate(['/auth']);
  }

  // update location on demand (requests permission)
  updateLocation() {
    if (!navigator.geolocation) {
      alert('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        if (!this.user) return;
        this.user.coords = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy };
        localStorage.setItem('petoriaUser', JSON.stringify(this.user));
        alert('Location updated');
      },
      err => {
        alert('Unable to get location: ' + err.message);
      },
      { timeout: 8000 }
    );
  }
}
