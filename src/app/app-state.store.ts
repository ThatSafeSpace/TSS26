import { Injectable, signal } from '@angular/core';
import { Entry, Statement } from './models';

@Injectable({
    providedIn: 'root',
})
export class AppStateStore {
    // Timer
    activateCooldownTimer = signal(false);

    // Museum entries
    allEntries = signal<Statement[] | null>(null);
    ratedEntries = signal<number[]>([]);
    currentID = signal<number | null>(null);
    currentEntry = signal<Statement | null>(null);
    startVoting = signal(false);

    // Sorting
    sortOrder = signal<'asc' | 'desc'>('desc');
    sortKey = signal<keyof Statement | ''>('date');

    // Mediathek
    videos = signal<any[] | null>(null);
    images = signal<any[] | null>(null);

    // Library
    library = signal<any[] | null>(null);

    // Supporters
    patrons = signal<any[] | null>(null);
    donors = signal<any[] | null>(null);
}
