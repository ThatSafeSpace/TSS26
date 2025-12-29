import { Injectable, signal } from '@angular/core';
import { MuseumMenuState } from './museum-menu.states';

@Injectable({ providedIn: 'root' })
export class MuseumMenuMachine {
    private history: MuseumMenuState[] = [];

    // current state of the menu
    readonly state = signal<MuseumMenuState>('ROOT');

    // ----- navigation API -----

    go(next: MuseumMenuState) {
        const current = this.state();
        if (current === next) return;

        this.history.push(current);
        this.state.set(next);
    }

    back() {
        const prev = this.history.pop();
        if (prev) {
            this.state.set(prev);
        } else {
            this.state.set('ROOT');
        }
    }

    reset() {
        this.history = [];
        this.state.set('ROOT');
    }

    // convenience helpers for templates
    is(state: MuseumMenuState): boolean {
        return this.state() === state;
    }

    force(state: MuseumMenuState) {
        this.history = [];
        this.state.set(state);
    }
}
