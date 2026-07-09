import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import AOS from 'aos';

@Component({
  selector: 'app-greenpaws',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './greenpaws.html',
  styleUrls: ['./greenpaws.css']
})
export class GreenPawsComponent {

  heroImage = '/assets/images/green-hero.jpg';

  ecoTips = [
    { icon: '♻️', title: 'Reuse & Recycle', text: 'Turn old clothes into pet bedding or toys. Reduce waste and save money.', expanded: false },
    { icon: '🍃', title: 'Go Natural', text: 'Use eco-friendly pet shampoos and bamboo brushes for grooming.', expanded: false },
    { icon: '🥣', title: 'Sustainable Feeding', text: 'Switch to biodegradable bowls and avoid single-use plastics.', expanded: false },
    { icon: '🐾', title: 'Adopt, Don’t Shop', text: 'Every adoption helps reduce pet overpopulation and promotes compassion.', expanded: false }
  ];

  stories = [
    {
      image: 'green/shelter.jpeg',
      title: 'Solar-Powered Shelter',
      description: 'A rescue center switched to solar energy, reducing carbon footprint by 70%.'
    },
    {
      image: 'green/freefeeding.png',
      title: 'Plastic-Free Feeding Stations',
      description: 'Local youth built metal feeders to replace plastic bowls for strays.'
    },
    {
      image: 'green/greenshade.png',
      title: 'Tree Shade Project',
      description: 'Volunteers planted 200 trees for strays to rest safely during summers.'
    }
  ];

  events = [
    { title: 'Tree Planting Drive', date: 'Nov 10, 2025', location: 'Pune Central Park', icon: '🌳' },
    { title: 'Clean the Kennel Day', date: 'Nov 15, 2025', location: 'Sunrise Shelter, Mumbai', icon: '🧽' },
    { title: 'Stray Feeding Sunday', date: 'Nov 20, 2025', location: 'Nashik Main Street', icon: '🥣' },
  ];

  stats = [
    { icon: '🌳', label: 'Trees Planted', value: 540 },
    { icon: '♻️', label: 'Plastic-Free Shelters', value: 12 },
    { icon: '🐾', label: 'Eco Workshops', value: 32 },
    { icon: '🐶', label: 'Green Adoptions', value: 200 },
  ];

  ngOnInit() {
    AOS.init({ duration: 1000, once: true });
    this.addLeafCursor();
  }

  toggleTip(index: number) {
    this.ecoTips[index].expanded = !this.ecoTips[index].expanded;
  }

  addLeafCursor() {
    const cursor = document.createElement('div');
    cursor.classList.add('leaf-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      const leaf = document.createElement('span');
      leaf.classList.add('leaf');
      leaf.style.left = e.pageX + 'px';
      leaf.style.top = e.pageY + 'px';
      document.body.appendChild(leaf);
      setTimeout(() => leaf.remove(), 1000);
    });
  }
}
