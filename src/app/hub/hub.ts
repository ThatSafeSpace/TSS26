import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-hub',
    standalone: true,
    imports: [RouterLink, TranslateModule],
    templateUrl: './hub.html',
    styleUrls: ['./hub.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hub {}
