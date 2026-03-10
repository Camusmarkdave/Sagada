import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sumaguing-cave',
  standalone: true, // Added
  imports: [CommonModule],
  templateUrl: './sumaguing-cave.html',
  styleUrl: './sumaguing-cave.css',
})
export class SumaguingCave {
  title = 'Sumaguing Cave';
  description = 'Explore the deepest cave in Sagada, known for its stunning rock formations.';
  features = [
    'Spelunking Adventure',
    'Underground Pools',
    'Unique Rock Formations'
  ];

  share() {
    if (navigator.share) {
      navigator.share({
        title: this.title,
        text: this.description,
        url: window.location.href
      });
    } else {
      alert('Share feature not supported on this browser');
    }
  }
}