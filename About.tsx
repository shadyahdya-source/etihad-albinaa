@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    @apply font-arabic text-gray-800 bg-white;
    direction: rtl;
  }

  ::selection {
    @apply bg-secondary-500 text-white;
  }
}

@layer components {
  .section-title {
    @apply text-3xl md:text-4xl lg:text-5xl font-bold text-primary-800 mb-4;
  }

  .section-subtitle {
    @apply text-lg md:text-xl text-gray-600 mb-12;
  }

  .container-custom {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }

  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary-500 text-white font-bold rounded-lg transition-all duration-300 hover:bg-secondary-600 hover:scale-105 hover:shadow-lg active:scale-95;
  }

  .btn-secondary {
    @apply inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg transition-all duration-300 hover:bg-white hover:text-primary-800;
  }

  .btn-outline {
    @apply inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent border-2 border-primary-500 text-primary-500 font-bold rounded-lg transition-all duration-300 hover:bg-primary-500 hover:text-white;
  }

  .card {
    @apply bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2;
  }

  .card-hover {
    @apply hover:shadow-2xl hover:-translate-y-2;
  }

  .gradient-primary {
    @apply bg-gradient-to-l from-primary-600 to-primary-800;
  }

  .gradient-secondary {
    @apply bg-gradient-to-l from-secondary-500 to-secondary-700;
  }

  .text-gradient {
    @apply bg-gradient-to-l from-primary-500 to-secondary-500 bg-clip-text text-transparent;
  }
}

@layer utilities {
  .animate-delay-100 {
    animation-delay: 100ms;
  }

  .animate-delay-200 {
    animation-delay: 200ms;
  }

  .animate-delay-300 {
    animation-delay: 300ms;
  }

  .animate-delay-400 {
    animation-delay: 400ms;
  }

  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
