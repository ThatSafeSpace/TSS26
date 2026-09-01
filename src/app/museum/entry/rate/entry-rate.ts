import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../api.service';
import { Statement } from '../../../models';
import { BackService } from '../../../services/back.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule } from '@ngx-translate/core';
import { AppStateStore } from '../../../app-state.store';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-museum-entry-rate',
    standalone: true,
    imports: [FontAwesomeModule, TranslateModule, FormsModule],
    templateUrl: './entry-rate.html',
    styleUrls: ['./entry-rate.css'],
})
export class MuseumEntryRate {
    faChevronLeft = faChevronLeft;

    statement = signal<Statement | null>(null);
    id = signal<number | null>(null);
    step = signal(1);
    voteForPunishment = signal(false);

    constructor(
        private route: ActivatedRoute,
        private api: ApiService,
        private back: BackService,
        public globals: AppStateStore
    ) {}

    ngOnInit() {
        const entry = this.route.snapshot.data['entry'] as Statement;
        if (!entry) return;

        this.statement.set(entry);
        this.id.set(entry.id);

        entry.hasBeenRated = false;
        this.globals.currentID.set(entry.id);
        this.globals.currentEntry.set(entry);
    }

    // -----------------------------
    // Wizard navigation
    // -----------------------------
    nextStep() {
        this.step.update((s) => Math.min((s + 1) as any, 5));
    }

    // -----------------------------
    // Voting
    // -----------------------------
    submit(vote: string) {
        const entry = this.statement();
        const id = this.id();
        if (!entry || id === null) return;

        entry.hasBeenRated = true;

        if (vote === 'punishY') {
            this.voteForPunishment.set(true);
        }

        // Update rated entries
        this.globals.ratedEntries.update((list) => (list.includes(id) ? list : [...list, id]));

        // Send vote
        this.api.putVoteOnID({ id, vote }).subscribe();

        // Load updated vote results
        this.loadVotes(id);

        // Move wizard forward
        this.nextStep();
    }

    loadVotes(id: number) {
        this.api.getVotesOnID(id).subscribe((votes) => {
            const entry = this.statement();
            if (!entry) return;

            Object.assign(entry, votes);
            this.statement.set({ ...entry });
        });
    }

    goBack() {
        this.back.goBack();
    }
}
