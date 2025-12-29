import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BackService } from '../services/back.service';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTwitter, faYoutube, faDiscord, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-share',
    standalone: true,
    imports: [RouterLink, TranslateModule, FontAwesomeModule, CommonModule],
    templateUrl: './share.html',
    styleUrls: ['./share.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Share {
    faTwitter = faTwitter;
    faYoutube = faYoutube;
    faEnvelope = faEnvelope;
    faDiscord = faDiscord;
    faInstagram = faInstagram;
    faExternalLinkAlt = faExternalLinkAlt;
    constructor(private back: BackService, public translateService: TranslateService) {}

    goBack() {
        this.back.goBack();
    }
}
