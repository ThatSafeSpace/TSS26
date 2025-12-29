import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MuseumMenuData {
    // 🔍 Search text
    readonly searchText = signal<string>('');

    // 🌐 Language filter: '', 'DE', 'EN', ...
    readonly language = signal<string>('');

    // 🔽 Sort key: 'date', 'length', 'agreeTotal', etc.
    readonly sortKey = signal<string>('');

    // ↕️ Sort order
    readonly sortOrder = signal<'asc' | 'desc'>('desc');

    // 🔢 How many entries to show
    readonly limit = signal<number>(20);

    // ----- API -----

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

    setLimit(n: number) {
        this.limit.set(n);
    }

    showMore(count = 5) {
        this.limit.update((n) => n + count);
    }

    clearFilter() {
        this.language.set('');
    }

    clearSort() {
        this.sortKey.set('');
        this.sortOrder.set('desc');
    }

    resetAll() {
        this.searchText.set('');
        this.language.set('');
        this.sortKey.set('');
        this.sortOrder.set('desc');
        this.limit.set(20);
    }
}
