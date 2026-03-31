// event service - handles getting and adding events
import { Injectable } from '@angular/core';
import { EventItem } from '../models/event.model';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  // mock data for testing, could be in a database or json server
  private events: EventItem[] = [
    {
      id: 1,
      title: 'Spring Tech Meetup',
      description: 'A networking event for developers.',
      category: 'Technology',
      location: 'Toronto',
      startDate: '2026-04-10',
      endDate: '2026-04-10',
      organizerEmail: 'organizer@example.com',
      attendees: 50
    }
  ];

  // get all events with a small delay to simulate server
  getEvents(): Observable<EventItem[]> {
    return of(this.events).pipe(delay(500));
  }

  // add event, 30% chance it fails to simulate server error
  addEvent(event: EventItem): Observable<EventItem> {
    const shouldFail = Math.random() < 0.3;

    if (shouldFail) {
      return throwError(() => new Error('Simulated server error while saving event.'));
    }

    event.id = this.events.length + 1;
    this.events.push(event);
    return of(event).pipe(delay(700));
  }

  // check if title already exists for async validation
  checkTitleExists(title: string): Observable<boolean> {
    const exists = this.events.some(
      e => e.title.toLowerCase() === title.toLowerCase()
    );
    return of(exists).pipe(delay(300));
  }
}
