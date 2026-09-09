import { Component } from '@angular/core';
import { MuseumMenuMachine } from './museum-menu.machine';
import { MuseumMenuData } from './museum-menu.data';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Router, RouterLink } from '@angular/router';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';

@Component({
    selector: 'app-museum-menu',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './menu.html',
    styleUrls: ['./menu.css'],
})
export class MuseumMenu {
    faChevronLeft = faChevronLeft;
    constructor(
        private router: Router,
        public menu: MuseumMenuMachine,
        public menuData: MuseumMenuData,
    ) {}
}
