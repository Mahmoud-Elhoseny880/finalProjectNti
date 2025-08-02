import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  Router,
  NavigationEnd,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  links = ['Home', 'About', 'Skills', 'Projects', 'Contact'];
  currentBgClass = 'bg-dark';

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateNavbarBg(event.urlAfterRedirects);
      });
  }

  updateNavbarBg(url: string) {
    switch (url) {
      case '/Home':
        this.currentBgClass = 'navbar-gradient';
        break;
      case '/About':
        this.currentBgClass = 'bg-dark';
        break;
      case '/Skills':
        this.currentBgClass = 'skills-section ';
        break;
      case '/Projects':
        this.currentBgClass = 'bg-dark';
        break;
      case '/Contact':
        this.currentBgClass = 'bg-dark';
        break;
      default:
        this.currentBgClass = 'bg-secondary';
        break;
    }
  }
}
