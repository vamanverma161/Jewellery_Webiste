import Home from './pages/Home';
import About from './pages/About';
import Collections from './pages/Collections';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import type { ComponentType } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  component: ComponentType;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    component: Home
  },
  {
    name: 'About',
    path: '/about',
    component: About
  },
  {
    name: 'Collections',
    path: '/collections',
    component: Collections
  },
  {
    name: 'Gallery',
    path: '/gallery',
    component: Gallery
  },
  {
    name: 'Contact',
    path: '/contact',
    component: Contact
  }
];

export default routes;
