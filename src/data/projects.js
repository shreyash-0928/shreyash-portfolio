// ── EDIT ME: projects ──────────────────────────────────────────────────
// To use a real screenshot, drop it in public/assets/projects/ and point
// `image` at it, e.g. '/assets/projects/screeneclipse.webp'.
// Set `visible: false` to hide a project without deleting it.
export const projects = [
  {
    id: 'screeneclipse', title: 'ScreenEclipse', category: 'Movie Discovery Platform',
    description: 'A cinematic movie discovery platform designed to make exploring trending movies and entertainment content intuitive and engaging.',
    features: ['Movie discovery interface', 'Trending content', 'Search functionality', 'Movie details', 'Trailer viewing experience', 'Cinematic dark interface'],
    technologies: ['React.js', 'Redux Toolkit', 'TMDB API'],
    image: '/assets/projects/screeneclipse.svg',
    liveUrl: 'https://screeneclipse.netlify.app/',
    githubUrl: 'https://github.com/shreyash-0928/screen-eclipse',
    featured: true, visible: true, bg: 'bg-petal',
  },
  {
    id: 'bulk-downloader', title: 'Bulk Image Downloader', category: 'Utility Web Application',
    description: 'A streamlined web application that simplifies downloading large collections of images with just a few clicks.',
    features: ['Bulk image downloading', 'Unsplash API integration', 'Image collection handling', 'Simple user interface'],
    technologies: ['React.js', 'Unsplash API'],
    image: '/assets/projects/bulk-downloader.svg',
    liveUrl: 'https://bulk-downloader.netlify.app/',
    githubUrl: 'https://github.com/shreyash-0928/Bulk-image-downloader',
    featured: true, visible: true, bg: 'bg-lightcyan',
  },
  {
    id: 'number-whiz', title: 'Number Whiz', category: 'Educational Web Application',
    description: 'An interactive educational game that makes mathematics more engaging for children through enjoyable learning challenges.',
    features: ['Interactive math challenges', 'Child-friendly interface', 'Engaging user experience'],
    technologies: ['React.js'],
    image: '/assets/projects/number-whiz.svg',
    liveUrl: 'https://mathivities.netlify.app/',
    githubUrl: 'https://github.com/shreyash-0928/number-whiz',
    featured: false, visible: true, bg: 'bg-blush',
  },
  {
    id: 'daily-weather', title: 'Daily Weather', category: 'Weather Application',
    description: 'A weather application displaying current weather information with dynamic backgrounds that adapt according to weather conditions and time.',
    features: ['Weather information', 'Temperature display', 'Dynamic backgrounds', 'Responsive interface'],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/assets/projects/daily-weather.svg',
    liveUrl: 'https://daily-weather-forcast-webapp.netlify.app/',
    githubUrl: 'https://github.com/shreyash-0928/weather-forcast-app',
    featured: false, visible: true, bg: 'bg-alice',
  },
  {
    // Hidden until real live/GitHub links are verified — fill them in, then set visible: true.
    id: 'tuneaura', title: 'TuneAura', category: 'Music Web Application',
    description: 'A mood-based music discovery and playlist experience powered by Spotify integration.',
    features: ['Mood-based discovery', 'Spotify API integration', 'Interactive interface', 'Playlist functionality'],
    technologies: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Spotify API'],
    image: '/assets/projects/tuneaura.svg',
    liveUrl: '', githubUrl: '',
    featured: false, visible: false, bg: 'bg-azure',
  },
]
