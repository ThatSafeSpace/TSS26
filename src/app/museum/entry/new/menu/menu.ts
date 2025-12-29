import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-museum-entry-add-menu',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './menu.html',
    styleUrls: ['./menu.css'],
})
export class MuseumEntryAddMenu {}
