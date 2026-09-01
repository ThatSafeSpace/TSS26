import { Component, signal, inject, computed } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import {
    TranslateModule,
    TranslatePipe,
    TranslateDirective,
    TranslateService,
} from '@ngx-translate/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
    faChevronLeft,
    faDonate,
    faLanguage,
    faSquareShareNodes,
} from '@fortawesome/free-solid-svg-icons';
import { SyllabusMenu } from '../syllabus/syllabus_menu/syllabus_menu';
import { MuseumMenu } from '../museum/menu/menu';
import { MuseumEntryAddMenu } from '../museum/entry/new/menu/menu';
import { MuseumEntryRateMenu } from '../museum/entry/rate/menu/menu';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [
        RouterLink,
        TranslateModule,
        FontAwesomeModule,
        SyllabusMenu,
        MuseumMenu,
        MuseumEntryAddMenu,
        MuseumEntryRateMenu,
    ],
    templateUrl: './header.html',
    styleUrl: './header.css',
})
export class Header {
    currentUrl = signal('/');
    constructor(public router: Router) {
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                this.currentUrl.set(event.urlAfterRedirects);
            }
        });
    }

    faSquareShareNodes = faSquareShareNodes;
    faLanguage = faLanguage;
    faChevronLeft = faChevronLeft;
    faDonate = faDonate;

    private translate = inject(TranslateService);
    private matchOptions = {
        paths: 'exact' as const,
        queryParams: 'ignored' as const,
        matrixParams: 'ignored' as const,
        fragment: 'ignored' as const,
    };

    get showSyllabus() {
        return ['/fallacies', '/biases', '/razors'].some((path) =>
            this.router.isActive(path, this.matchOptions)
        );
    }
    get showMuseum() {
        return ['/list'].some((path) => this.router.isActive(path, this.matchOptions));
    }

    get showEntryAdd() {
        return ['/new'].some((path) => this.router.isActive(path, this.matchOptions));
    }

    showEntryRate = computed(() => /^\/entry\/\d+$/.test(this.currentUrl()));

    useLanguage(language: string): void {
        this.translate.use(language);
    }

    //change Language Settings
    languageSelection = false;
    showUpperLanguageMenu = true;
    toggleLanguageSettings() {
        this.languageSelection = !this.languageSelection;
        this.showUpperLanguageMenu = !this.showUpperLanguageMenu;
    }
}
