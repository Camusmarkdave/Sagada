import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hanging-coffins',
  standalone: true, // Added
  imports: [CommonModule],
  templateUrl: './hanging-coffins.html',
  styleUrl: './hanging-coffins.css',
})
export class HangingCoffins {
  title = 'The Hanging Coffins';
  description = 'Witness the ancient burial tradition of the Igorots in Echo Valley.';
  features = [
    'Historical Significance',
    'Echo Valley Trek',
    'Limestone Formations'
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