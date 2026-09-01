import { Routes } from '@angular/router';
import { Impressum } from './impressum/impressum';
import { Dsgvo } from './dsgvo/dsgvo';
import { Info } from './info/info';
import { Hub } from './hub/hub';
import { Museum } from './museum/museum';
import { Library } from './library/library';
import { Syllabus } from './syllabus/syllabus';
import { Media } from './media/media';
import { SyllabusRazors } from './syllabus/syllabus_razors/syllabus_razors';
import { SyllabusBiases } from './syllabus/syllabus_biases/syllabus_biases';
import { SyllabusFallacies } from './syllabus/syllabus_fallacies/syllabus_fallacies';
import { Support } from './support/support';
import { WallOfFame } from './support/WallOfFame/WallOfFame';
import { Share } from './share/share';
import { MuseumEntryAdd } from './museum/entry/new/entry-add';
import { MuseumEntryRate } from './museum/entry/rate/entry-rate';
import { entryResolver } from './museum/entry/entry-resolver';

export const routes: Routes = [
    { path: '', redirectTo: '/info', pathMatch: 'full' },
    { path: 'info', component: Info },
    { path: 'impressum', component: Impressum },
    { path: 'dsgvo', component: Dsgvo },
    { path: 'hub', component: Hub },
    { path: 'list', component: Museum },

    // Museum detail view
    { path: 'entry/:id', component: MuseumEntryRate, resolve: { entry: entryResolver } },

    { path: 'library', component: Library },
    { path: 'syllabus', component: Syllabus },
    { path: 'fallacies', component: SyllabusFallacies },
    { path: 'biases', component: SyllabusBiases },
    { path: 'razors', component: SyllabusRazors },
    { path: 'media', component: Media },
    { path: 'support', component: Support },
    { path: 'wallOfFame', component: WallOfFame },
    { path: 'share', component: Share },
    { path: 'new', component: MuseumEntryAdd },

    // add more routes here
];
