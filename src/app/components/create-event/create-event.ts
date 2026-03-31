// create event component - reactive form with validation
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { EventService } from '../../services/event';
import { dateRangeValidator } from '../../validators/date-range.validator';
import { uniqueTitleValidator } from '../../validators/unique-title.validator';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './create-event.html',
  styleUrl: './create-event.css'
})
export class CreateEventComponent {
  eventForm: FormGroup;
  submitting = false;
  categories = ['Technology', 'Business', 'Education', 'Social', 'Community'];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private snackBar: MatSnackBar
  ) {
    // build the reactive form with validators
    this.eventForm = this.fb.group(
      {
        title: [
          '',
          [Validators.required, Validators.minLength(3)],
          [uniqueTitleValidator(this.eventService)]  // async validator for unique title
        ],
        description: ['', [Validators.required, Validators.minLength(10)]],
        category: ['', Validators.required],
        location: ['', Validators.required],
        startDate: ['', Validators.required],
        endDate: ['', Validators.required],
        organizerEmail: ['', [Validators.required, Validators.email]],
        attendees: [1, [Validators.required, Validators.min(1)]]
      },
      { validators: dateRangeValidator() }  // custom group validator for date range
    );
  }

  // handle form submit
  onSubmit(): void {
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      this.snackBar.open('Please fix the form errors before submitting.', 'Close', {
        duration: 3000
      });
      return;
    }

    this.submitting = true;

    // format dates before sending
    const formValue = {
      ...this.eventForm.value,
      startDate: this.formatDate(this.eventForm.value.startDate),
      endDate: this.formatDate(this.eventForm.value.endDate)
    };

    // subscribe to the service, handle success and error
    this.eventService.addEvent(formValue).subscribe({
      next: () => {
        this.submitting = false;
        this.snackBar.open('Event created successfully!', 'Close', {
          duration: 3000
        });
        this.eventForm.reset();
      },
      error: () => {
        this.submitting = false;
        this.snackBar.open('Something went wrong while saving the event.', 'Close', {
          duration: 4000
        });
      }
    });
  }

  // convert date to string format
  private formatDate(date: Date): string {
    return new Date(date).toISOString().split('T')[0];
  }

  // shortcut to access form controls in template
  get f() {
    return this.eventForm.controls;
  }
}
