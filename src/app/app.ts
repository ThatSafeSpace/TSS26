import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
    TranslatePipe,
    TranslateDirective,
    TranslateService,
    TranslateModule,
} from '@ngx-translate/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Impressum } from './impressum/impressum';
import { Dsgvo } from './dsgvo/dsgvo';
import { Info } from './info/info';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, Header, Footer],
    templateUrl: './app.html',
    styleUrl: './app.css',
})
export class App {}
