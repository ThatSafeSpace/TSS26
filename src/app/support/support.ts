import { ChangeDetectionStrategy, Component } from '@angular/core';
import { faHeart, faAward, faStar } from '@fortawesome/free-solid-svg-icons';
import {} from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPatreon, faPaypal } from '@fortawesome/free-brands-svg-icons';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-support',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule],
    templateUrl: './support.html',
    styleUrls: ['./support.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Support {
    faHeart = faHeart;
    faAward = faAward;
    faPatreon = faPatreon;
    faPaypal = faPaypal;
    faStar = faStar;
}


