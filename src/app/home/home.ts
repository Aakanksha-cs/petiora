import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
constructor(private router: Router) {}

  pets = [
    { name: 'Bella', age: '2 Years', breed: 'Labrador', image: 'for-adop/labrador-dog.jpeg' },
    { name: 'Milo', age: '1 Year', breed: 'Beagle', image: 'for-adop/beagle-dog.jpeg' },
    { name: 'Simba', age: '3 Years', breed: 'Golden Retriever', image: 'about/heyor.png' },
    { name: 'Luna', age: '2 Years', breed: 'Indie', image: 'about/indiee.png' }
  ];

  goTo(path: string) {
    this.router.navigate([`/${path}`]);
  }
}
