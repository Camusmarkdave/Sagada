import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sea-clouds',
  standalone: true, // Added
  imports: [CommonModule],
  templateUrl: './sea-clouds.html',
  styleUrl: './sea-clouds.css',
})
export class SeaClouds {
  title = 'Sea of Clouds';
  description = 'Experience the breathtaking sunrise at Kiltepan Peak.';
  features = [
    'Sunrise Viewing',
    'Panoramic Views',
    'Coffee with a View'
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