import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects = [
    {
      title: 'EduPlatform - Learning System',
      description:
        'A responsive educational platform with login system, course tracking, and interactive UI.',
      image: 'lap.png',
      link: 'https://github.com/Mahmoud-Elhoseny880',
    },
    {
      title: 'TaskMate - ToDo Manager',
      description:
        'A MEAN stack productivity app with task creation, filtering, and drag-n-drop feature.',
      image: 'lap.png',
      link: 'https://github.com/Mahmoud-Elhoseny880',
    },
    {
      title: 'WeatherNow App',
      description:
        'A modern Angular-based weather app using public APIs to track live weather conditions.',
      image: 'lap.png',
      link: 'https://github.com/Mahmoud-Elhoseny880',
    },
  ];
}
