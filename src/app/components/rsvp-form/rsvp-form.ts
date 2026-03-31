// rsvp form - template driven form with ngModel
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-rsvp-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './rsvp-form.html',
  styleUrl: './rsvp-form.css'
})
export class RsvpFormComponent {
  // default rsvp values
  rsvp = {
    name: '',
    email: '',
    guests: 1,
    message: ''
  };

  constructor(private snackBar: MatSnackBar) {}

  // submit the rsvp form
  submitRsvp(form: NgForm): void {
    if (form.invalid) {
      this.snackBar.open('Please complete the RSVP form correctly.', 'Close', {
        duration: 3000
      });
      return;
    }

    // show success message with snackbar
    this.snackBar.open('RSVP submitted successfully!', 'Close', {
      duration: 3000
    });

    // reset the form after submitting
    form.resetForm({
      name: '',
      email: '',
      guests: 1,
      message: ''
    });
  }
}