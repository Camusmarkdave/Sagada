import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-now',
  standalone: true, // Added
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './book-now.html',
  styleUrl: './book-now.css',
})
export class BookNow {
  bookingForm: FormGroup;
  isSubmitted = false;

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      date: ['', Validators.required],
      guests: [1, [Validators.required, Validators.min(1)]],
      tourType: ['hanging-coffins', Validators.required]
    });
  }

  onSubmit() {
    this.isSubmitted = true;
    if (this.bookingForm.valid) {
      alert('Thank you for booking! We will get back to you shortly.');
      this.bookingForm.reset({ guests: 1, tourType: 'hanging-coffins' });
      this.isSubmitted = false;
    }
  }
}