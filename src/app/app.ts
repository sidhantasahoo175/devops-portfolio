import { Component } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Stack } from './components/stack/stack';
import { Pipeline } from './components/pipeline/pipeline';
import { Projects } from './components/projects/projects';
import { Footer } from './components/footer/footer';
import { About } from './components/about/about';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    Hero,
    About,
    Stack,
    Pipeline,
    Projects,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}