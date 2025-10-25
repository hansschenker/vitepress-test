import { defineConfig } from 'vitepress'

// IMPORTANT: set `base` to your repo name for project pages.
// For https://USERNAME.github.io/REPO_NAME/ use base: '/REPO_NAME/'
// For a user/organization site (https://USERNAME.github.io/) use base: '/'

export default defineConfig({
  title: 'My Samples',
  description: 'Filter, Map, Timer demos',
  base: 'https://hansschenker.github.io/vitepress-test',         // <-- change to your repository name
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Filter', link: '/samples/filter/' },
      { text: 'Map', link: '/samples/map/' },
      { text: 'Timer', link: '/samples/timer/' }
    ]
  }
})
