import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class MuseumMenuService {
    // 🔍 Search text
    searchText = signal<string>('');

    // 🌐 Language filter
    language = signal<string>(''); // empty = all languages

    // 🔽 Sort key
    sortKey = signal<string>(''); // e.g. 'date', 'agreeTotal'

    // ↕️ Sort order
    sortOrder = signal<'asc' | 'desc'>('desc');

    // 🔢 Pagination limit
    limit = signal<number>(20);

    // ---- PUBLIC API ----

    setSearch(text: string) {
        this.searchText.set(text);
    }

    setLanguage(lang: string) {
        this.language.set(lang);
    }

    setSortKey(key: string) {
        this.sortKey.set(key);
    }

    toggleSortOrder() {
        this.sortOrder.update((o) => (o === 'asc' ? 'desc' : 'asc'));
    }

    showMore(count = 5) {
        this.limit.update((n) => n + count);
    }

    reset() {
        this.searchText.set('');
        this.language.set('');
        this.sortKey.set('');
        this.sortOrder.set('desc');
        this.limit.set(20);
    }
}
