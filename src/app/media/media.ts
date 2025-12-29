import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faFilm, faImage } from '@fortawesome/free-solid-svg-icons';
import { BackService } from '../services/back.service';
import { AppStateStore } from '../app-state.store';
import { MediaStore } from './media.store';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-media',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule, CommonModule],
    templateUrl: './media.html',
    styleUrls: ['./media.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Media {
    private translate = inject(TranslateService);

    faFilm = faFilm;
    faImage = faImage;
    faChevronLeft = faChevronLeft;

    // UI mode: 'videos' or 'images'
    mode = signal<'videos' | 'images'>('videos');

    // unified reactive value
    mediathek$ = computed(() => {
        return this.mode() === 'videos' ? this.state.videos() : this.state.images();
    });

    // local UI state
    showVideosMode = true;

    constructor(
        private back: BackService,
        private state: AppStateStore,
        private mediaStore: MediaStore
    ) {
        this.mediaStore.loadVideos();
        this.mediaStore.loadImages();
    }

    goBack() {
        this.back.goBack();
    }

    showVideos() {
        this.mode.set('videos');
    }

    showImages() {
        this.mode.set('images');
    }
}
