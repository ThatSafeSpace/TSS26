import { Injectable, computed, signal } from '@angular/core';
import { ApiService } from '../api.service';
import { AppStateStore } from '../app-state.store';
import { MuseumMenuData } from './menu/museum-menu.data';

import { Statement } from '../models';

@Injectable({
    providedIn: 'root',
})
export class MuseumStore {
    // which IDs have their results expanded
    private expandedIds = signal<Set<number>>(new Set());

    // how many entries to show
    filterNumber = signal<number>(20);

    constructor(
        private api: ApiService,
        private state: AppStateStore,
        private menuData: MuseumMenuData
    ) {}

    // ---- PUBLIC API ----

    loadEntries() {
        if (this.state.allEntries() !== null) {
            // already loaded; just rebuild approved info if needed
            this.flagRatedAndExpand();
            return;
        }

        this.api.getAllEntries().subscribe({
            next: (entries) => {
                const ratedIds = this.state.ratedEntries();

                let processed = entries.map((e) => ({
                    ...e,
                    hasBeenRated: ratedIds.includes(e.id),
                }));

                // shuffle
                processed = this.randomise(processed);

                // bring currentID to the front if present
                const currentId = this.state.currentID();
                if (currentId != null) {
                    const idx = processed.findIndex((e) => e.id === currentId);
                    if (idx > -1) {
                        const [current] = processed.splice(idx, 1);
                        processed.unshift(current);
                    }
                }

                this.state.allEntries.set(processed);
                this.flagRatedAndExpand();
            },
            error: (err) => {
                console.error('Error loading entries', err);
            },
        });
    }

    // load votes and expand for a single entry
    loadVotesAndMaybeExpand(entry: Statement) {
        if (entry.hasBeenRated || !entry.agreeY) {
            this.loadVotes(entry.id);
        }
        this.toggleExpanded(entry.id);
    }

    showFiveMoreEntries() {
        this.filterNumber.update((n) => n + 5);
    }

    isExpanded(id: number): boolean {
        return this.expandedIds().has(id);
    }

    // ---- DERIVED DATA (no pipes!) ----

    private filteredAndSorted = computed(() => {
        const entries = this.state.allEntries() ?? [];

        const searchText = this.menuData.searchText().toLowerCase();
        const languageFilter = this.menuData.language();
        const sortKey = this.menuData.sortKey();
        const sortOrder = this.menuData.sortOrder();
        const limit = this.menuData.limit();

        // filter by search + language
        let result = entries.filter((e) => {
            const matchesSearch =
                !searchText ||
                e.phrase.toLowerCase().includes(searchText) ||
                (e.tags ?? '').toLowerCase().includes(searchText);

            const matchesLanguage = !languageFilter || e.language === languageFilter;

            return matchesSearch && matchesLanguage;
        });

        const totalFilteredCount = result.length;

        // sort
        if (sortKey) {
            result = [...result].sort((a: any, b: any) => {
                const av = a[sortKey];
                const bv = b[sortKey];
                if (av == null && bv == null) return 0;
                if (av == null) return sortOrder === 'asc' ? -1 : 1;
                if (bv == null) return sortOrder === 'asc' ? 1 : -1;
                if (av < bv) return sortOrder === 'asc' ? -1 : 1;
                if (av > bv) return sortOrder === 'asc' ? 1 : -1;
                return 0;
            });
        }

        // pagination / slice
        const endset = result.slice(0, limit);

        return { endset, totalFilteredCount };
    });

    visibleEntries = computed(() => this.filteredAndSorted().endset);
    totalFilteredCount = computed(() => this.filteredAndSorted().totalFilteredCount);

    // ---- INTERNAL HELPERS ----

    private loadVotes(id: number) {
        this.api.getVotesOnID(id).subscribe((arg) => {
            const entries = this.state.allEntries();
            if (!entries) return;

            const updated = entries.map((e) =>
                e.id === id
                    ? {
                          ...e,
                          agreeY: arg.agreeY,
                          agreeN: arg.agreeN,
                          offendedY: arg.offendedY,
                          offendedN: arg.offendedN,
                          punishY: arg.punishY,
                          punishN: arg.punishN,
                          fine: arg.fine,
                          jail: arg.jail,
                          harm: arg.harm,
                          death: arg.death,
                          agreeTotal: arg.agreeTotal,
                      }
                    : e
            );

            this.state.allEntries.set(updated);
        });
    }

    private toggleExpanded(id: number) {
        this.expandedIds.update((set) => {
            const next = new Set(set);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }

    private flagRatedAndExpand() {
        const entries = this.state.allEntries();
        if (!entries) return;

        const ratedIds = this.state.ratedEntries();
        const updated = entries.map((e) => ({
            ...e,
            hasBeenRated: ratedIds.includes(e.id),
        }));

        // auto-expand rated ones like before
        const expanded = new Set<number>();
        updated.forEach((e) => {
            if (e.hasBeenRated) expanded.add(e.id);
        });

        this.state.allEntries.set(updated);
        this.expandedIds.set(expanded);
    }

    private randomise<T>(array: T[]): T[] {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }
}
