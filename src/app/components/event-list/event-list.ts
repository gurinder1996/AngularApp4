// event list component - displays all events using material cards
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService } from '../../services/event';
import { EventItem } from '../../models/event.model';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatSnackBarModule],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventListComponent implements OnInit {
  events: EventItem[] = [];
  loading = true;

  constructor(
    private eventService: EventService,
    private snackBar: MatSnackBar
  ) {}

  // load events when component starts
  ngOnInit(): void {
    this.eventService.getEvents().subscribe({
      next: data => {
        this.events = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        // show snackbar if it cant load
        this.snackBar.open('Could not load events.', 'Close', {
          duration: 3000
        });
      }
    });
  }
}