import { Component } from '@angular/core';
import { MuseumMenuMachine } from './museum-menu.machine';
import { MuseumMenuData } from './museum-menu.data';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
@Component({
    selector: 'app-museum-menu',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './menu.html',
    styleUrls: ['./menu.css'],
})
export class MuseumMenu {
    constructor(
        private router: Router,
        public menu: MuseumMenuMachine,
        public menuData: MuseumMenuData
    ) {}
}
