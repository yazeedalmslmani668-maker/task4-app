import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Item } from './item/item';
import { Details } from './item/details/details';
import { List } from './item/list/list';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'contact', component: Contact },
    { path: 'about', component: About },
    {
        path: 'item/:id',
        component: Item,
        children: [
            { path: 'details', component: Details },
            { path: 'list', component: List }
        ]
    }
];