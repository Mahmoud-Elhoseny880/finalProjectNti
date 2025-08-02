import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Projects } from './pages/projects/projects';
import { Contact } from './pages/contact/contact';
import { Skills } from './pages/skills/skills';



export const routes: Routes = [
  {
    path: 'Home',
    component: Home,
    title: 'Home',
    data: { animation: 'HomePage' },
  },
  {
    path: 'About',
    component: About,
    title: 'About',
    data: { animation: 'AboutPage' },
  },
  {
    path: 'Skills',
    component: Skills,
    title: 'Skills',
    data: { animation: 'SkillsPage' },
  },
  {
    path: 'Projects',
    component: Projects,
    title: 'Projects',
    data: { animation: 'ProjectsPage' },
  },
  {
    path: 'Contact',
    component: Contact,
    title: 'Contact',
    data: { animation: 'ContactPage' },
  },
  { path: '', redirectTo: 'Home', pathMatch: 'full' },
];
