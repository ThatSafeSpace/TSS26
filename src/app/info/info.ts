import { TranslateModule } from '@ngx-translate/core';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-info',
    imports: [RouterLink, TranslateModule, MatExpansionModule],
    templateUrl: './info.html',
    styleUrl: './info.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Info {
    readonly panelOpenState = signal(false);
}
