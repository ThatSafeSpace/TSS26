import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, AfterViewInit, Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ViewportScroller } from '@angular/common';
import {
    faTimes,
    faThumbsDown,
    faThumbsUp,
    faStarHalfAlt,
} from '@fortawesome/free-solid-svg-icons';
import { MuseumStore } from './museum.store';
import { AppStateStore } from '../app-state.store';
import { MuseumMenuMachine } from './menu/museum-menu.machine';
import { MuseumMenuData } from './menu/museum-menu.data';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-museum',
    standalone: true,
    imports: [RouterLink, TranslateModule, CommonModule],
    templateUrl: './museum.html',
    styleUrls: ['./museum.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Museum implements OnInit, AfterViewInit {
    // icons
    faTimes = faTimes;
    faThumbsDown = faThumbsDown;
    faThumbsUp = faThumbsUp;
    faStarHalfAlt = faStarHalfAlt;

    // signals from store
    entries$;
    totalFilteredCount$;

    constructor(
        private vps: ViewportScroller,
        private museumStore: MuseumStore,
        public state: AppStateStore,
        public menuMachine: MuseumMenuMachine,
        public menuData: MuseumMenuData,
    ) {
        this.entries$ = this.museumStore.visibleEntries;
        this.totalFilteredCount$ = this.museumStore.totalFilteredCount;
    }

    ngOnInit() {
        this.museumStore.loadEntries();
    }

    ngAfterViewInit() {
        const currentId = this.state.currentID();
        if (currentId != null) {
            const element = document.querySelector('#item-' + currentId);
            if (element)
                (element as HTMLElement).scrollIntoView({ behavior: 'auto', block: 'center' });
        }
    }

    trackById(index: number, item: any) {
        return item?.id ?? index;
    }

    onToggleEntry(entry: any) {
        this.museumStore.loadVotesAndMaybeExpand(entry);
    }

    showFiveMoreEntries() {
        this.museumStore.showFiveMoreEntries();
    }

    isExpanded(entryId: number): boolean {
        return this.museumStore.isExpanded(entryId);
    }
}
