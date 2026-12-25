interface MediaItem {
  src: string;
  alt: { es: string; en: string };
  width: number;
  height: number;
}

interface VideoItem {
  src: string;
  poster: string;
  alt: { es: string; en: string };
  type: "local" | "youtube" | "vimeo";
}

export const heroImage: MediaItem = {
  src: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920&q=80",
  alt: {
    es: "TODO: Campo de golf al amanecer con vista panoramica",
    en: "TODO: Golf course at sunrise with panoramic view",
  },
  width: 1920,
  height: 1080,
};

export const heroVideo: VideoItem = {
  src: "TODO:/media/hero-video.mp4",
  poster:
    "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920&q=80",
  alt: {
    es: "TODO: Ricardo ensenando golf en el campo",
    en: "TODO: Ricardo teaching golf on the course",
  },
  type: "local",
};

export const historyImage: MediaItem = {
  src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&q=80",
  alt: {
    es: "TODO: Ricardo Velazquez en el campo de golf",
    en: "TODO: Ricardo Velazquez on the golf course",
  },
  width: 1200,
  height: 800,
};

export const programImages: MediaItem[] = [
  {
    src: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&q=80",
    alt: {
      es: "TODO: Clase privada de golf",
      en: "TODO: Private golf lesson",
    },
    width: 800,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1596727362302-b8d891c42ab8?w=800&q=80",
    alt: {
      es: "TODO: Analisis de swing",
      en: "TODO: Swing analysis",
    },
    width: 800,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1540539234-c14a20fb7c7b?w=800&q=80",
    alt: {
      es: "TODO: Practica en el campo",
      en: "TODO: On-course practice",
    },
    width: 800,
    height: 600,
  },
];

export const featuredVideo: VideoItem = {
  src: "TODO:https://www.youtube.com/embed/VIDEO_ID",
  poster:
    "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1200&q=80",
  alt: {
    es: "TODO: Video destacado de Ricardo ensenando tecnicas de golf",
    en: "TODO: Featured video of Ricardo teaching golf techniques",
  },
  type: "youtube",
};

export const galleryImages: MediaItem[] = [
  {
    src: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1000&q=80",
    alt: {
      es: "TODO: Campo de golf con vista al mar",
      en: "TODO: Golf course with ocean view",
    },
    width: 1000,
    height: 667,
  },
  {
    src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1000&q=80",
    alt: {
      es: "TODO: Instructor guiando a un alumno",
      en: "TODO: Instructor guiding a student",
    },
    width: 1000,
    height: 667,
  },
  {
    src: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=1000&q=80",
    alt: {
      es: "TODO: Detalle de equipo de golf profesional",
      en: "TODO: Professional golf equipment detail",
    },
    width: 1000,
    height: 667,
  },
  {
    src: "https://images.unsplash.com/photo-1592919505780-303950717480?w=1000&q=80",
    alt: {
      es: "TODO: Practica de putting en green",
      en: "TODO: Putting practice on the green",
    },
    width: 1000,
    height: 667,
  },
  {
    src: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=1000&q=80",
    alt: {
      es: "TODO: Alumno practicando el swing",
      en: "TODO: Student practicing their swing",
    },
    width: 1000,
    height: 667,
  },
  {
    src: "https://images.unsplash.com/photo-1633078654544-61b3455b9161?w=1000&q=80",
    alt: {
      es: "TODO: Vista aerea del campo de golf",
      en: "TODO: Aerial view of the golf course",
    },
    width: 1000,
    height: 667,
  },
];
