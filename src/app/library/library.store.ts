import { Injectable } from '@angular/core';
import { ApiService } from '../api.service';
import { AppStateStore } from '../app-state.store';

@Injectable({
    providedIn: 'root',
})
export class LibraryStore {
    constructor(private api: ApiService, private state: AppStateStore) {}

    loadLibrary() {
        if (this.state.library() !== null) return;
        this.api.getLibrary().subscribe((data) => {
            this.state.library.set(data);
        });
    }
}
