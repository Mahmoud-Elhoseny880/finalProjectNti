import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skills = [
    { name: 'HTML', icon: ' html.png' },
    { name: 'CSS', icon: 'CSS.3.svg' },
    { name: 'JavaScript', icon: 'javascript.png' },
    { name: 'TypeScript', icon: 'Typescript.png' },
    { name: 'Angular', icon: 'angular.png' },
    { name: 'Node.js', icon: 'node.png' },
    { name: 'MongoDB', icon: 'mongodb.webp' },
    { name: 'Express', icon: 'express-js.png' },
    { name: 'Git', icon: 'github-icon-lg.png' },
    { name: 'Bootstrap', icon: 'Bootstrap.png' },
  ];
}
