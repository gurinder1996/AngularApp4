// routes for the event planner app
import { Routes } from '@angular/router';
import { CreateEventComponent } from './components/create-event/create-event';
import { EventListComponent } from './components/event-list/event-list';
import { RsvpFormComponent } from './components/rsvp-form/rsvp-form';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },  // default goes to event list
  { path: 'events', component: EventListComponent },
  { path: 'create-event', component: CreateEventComponent },
  { path: 'rsvp', component: RsvpFormComponent }
];