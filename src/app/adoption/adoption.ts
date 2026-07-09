import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Pet {
  id?: number;
  name: string;
  age: string;
  breed: string;
  personality: 'calm' | 'playful' | 'friendly' | 'shy' | string;
  image: string;
}

interface AdoptionStory {
  name: string;
  image: string;
  message: string;
}

interface Volunteer {
  name: string;
  role: string;
  image: string;
}

@Component({
  selector: 'app-adoption',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adoption.html',
  styleUrls: ['./adoption.css'],
})
export class AdoptionComponent implements OnInit {
closeDetails() {
throw new Error('Method not implemented.');
}
  // UI flags
  showEntryAnim = true;
  showQuiz = false;
  selectedPreference: string | null = null;

  // Data
  pets: Pet[] = [
    { id: 1, name: 'Milo', age: '2 yrs', breed: 'Beagle', personality: 'playful', image: 'for-adop/beagle-dog.jpeg' },
    { id: 2, name: 'Luna', age: '1 yr', breed: 'Siamese Cat', personality: 'calm', image: 'for-adop/siamese-cat.jpeg' },
    { id: 3, name: 'Bella', age: '3 yrs', breed: 'Labrador', personality: 'friendly', image: 'for-adop/labrador-dog.jpeg' },
    { id: 4, name: 'Nibbles', age: '6 mo', breed: 'Bunny', personality: 'shy', image: 'for-adop/bunnnyforadopt.png' },
    { id: 5, name: 'Kiwi', age: '1.5 yrs', breed: 'Parrot', personality: 'playful', image: 'for-adop/kiwi-parrot.png' },
  ];
  displayedPets: Pet[] = [];

  adoptionStories: AdoptionStory[] = [
    { name: 'Coco', image: 'rescued/coco.png', message: 'Once shy and scared, now loves cuddles and car rides!' },
    { name: 'Max', image: 'rescued/max-adopted.png', message: 'Rescued from the streets — now lives like a king!' },
    { name: 'Lily', image: 'adopted/lily.jpeg', message: 'Her new family says she brings sunshine every day ☀️' },
  ];

  volunteers: Volunteer[] = [
    { name: 'Aarav Singh', role: 'Animal Rescuer', image: 'rescuever/aaravspecial.jpeg' },
    { name: 'Riya Sharma', role: 'Vet & Care Specialist', image: 'rescuever/riyavetcare.jpeg' },
    { name: 'kunal Narke', role: 'Adoption Coordinator', image: 'rescuever/kunall.jpeg' },
  ];

  // keep latest search term if needed
  private _searchTerm = '';

  // ViewChild to clear the input value on reset (add #searchInput to HTML input)
  @ViewChild('searchInput', { static: false }) searchInputRef?: ElementRef<HTMLInputElement>;

  ngOnInit(): void {
    this.displayedPets = [...this.pets];

    // auto-hide entry animation
    setTimeout(() => {
      this.showEntryAnim = false;
    }, 1200);
  }

  // Called from (input)="onSearchChange($any($event.target).value)"
  onSearchChange(value: string): void {
    this._searchTerm = String(value || '').trim().toLowerCase();
    this.applyFilters();
  }

  // Open quiz modal
  openQuiz(): void {
    this.showQuiz = true;
    this.selectedPreference = null;
  }

  // When a quiz option is chosen
  choosePreference(pref: string): void {
    this.selectedPreference = pref;
    this.applyFilters();
    // close quiz after a short delay for UX
    setTimeout(() => (this.showQuiz = false), 300);
  }

  // Reset filters + clear input visually
  resetFilters(): void {
    this._searchTerm = '';
    this.selectedPreference = null;
    this.displayedPets = [...this.pets];

    // clear the input element if present
    try {
      if (this.searchInputRef && this.searchInputRef.nativeElement) {
        this.searchInputRef.nativeElement.value = '';
      }
    } catch (e) {
      // ignore if ViewChild access fails
    }

    // close quiz if open
    this.showQuiz = false;
  }

  // Reusable filtering
  private applyFilters(): void {
    const term = this._searchTerm;
    const pref = this.selectedPreference ? String(this.selectedPreference).toLowerCase() : null;

    this.displayedPets = this.pets.filter((p) => {
      const matchesPref = pref ? p.personality.toLowerCase().includes(pref) : true;
      const matchesText = term
        ? (p.name + ' ' + p.breed + ' ' + p.age).toLowerCase().includes(term)
        : true;
      return matchesPref && matchesText;
    });
  }

  // Adopt (placeholder)
  showAdoptAlert = false;
adoptPet(pet: Pet): void {
  this.selectedPet = pet;
  this.showAdoptAlert = true;
}


  // Details (replace inline alert usage)
  showDetails(pet: Pet): void {
    // you can replace this with a modal later
    window.alert(`Open profile for ${pet.name}\nBreed: ${pet.breed}\nAge: ${pet.age}`);
  }
  selectedPet: Pet | null = null;
showDetailsModal = false;

adoptionContact = {
  name: 'Petiora Adoption Team',
  phone: '919876543210'
};




}
