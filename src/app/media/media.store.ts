import { Injectable } from '@angular/core';
import { ApiService } from '../api.service';
import { AppStateStore } from '../app-state.store';

@Injectable({
    providedIn: 'root',
})
export class MediaStore {
    constructor(private api: ApiService, private state: AppStateStore) {}

    loadVideos() {
        if (this.state.videos() !== null) return;
        this.api.getAllVideos().subscribe((res) => {
            this.state.videos.set(res);
        });
    }

    loadImages() {
        if (this.state.images() !== null) return;
        this.api.getAllImages().subscribe((res) => {
            this.state.images.set(res);
        });
    }
}
