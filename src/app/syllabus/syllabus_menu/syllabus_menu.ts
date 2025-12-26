import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-syllabus-menu',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './syllabus_menu.html',
    styleUrls: ['./syllabus_menu.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SyllabusMenu {
    faChevronLeft = faChevronLeft;
}
