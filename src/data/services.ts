export interface Service {
  id: number;
  title: string;
  category: string;
  price: string;
  rating: number;
  numReviews: number;
  location: string;
  imageUrl: string;
  provider: {
    name: string;
    avatar: string;
    rating: number;
  };
}

export const services: Service[] = [
  {
    id: 1,
    title: "Jardinage et entretien de plantes",
    category: "Jardinage",
    price: "20€/h",
    rating: 4.8,
    numReviews: 24,
    location: "Paris 11ème",
    imageUrl: "https://images.unsplash.com/photo-1557429287-b2e26467fc2b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    provider: {
      name: "Thomas D.",
      avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80",
      rating: 4.9
    }
  },
  {
    id: 2,
    title: "Cours de cuisine française à domicile",
    category: "Cuisine",
    price: "35€/h",
    rating: 4.9,
    numReviews: 18,
    location: "Lyon 2ème",
    imageUrl: "https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1568&q=80",
    provider: {
      name: "Marie L.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=761&q=80",
      rating: 4.8
    }
  },
  {
    id: 3,
    title: "Aide au déménagement avec camionnette",
    category: "Déménagement",
    price: "25€/h",
    rating: 4.7,
    numReviews: 32,
    location: "Marseille",
    imageUrl: "https://images.unsplash.com/photo-1600518863-0d4354287e2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    provider: {
      name: "Lucas M.",
      avatar: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1376&q=80",
      rating: 4.7
    }
  },
  {
    id: 4,
    title: "Réparation d'appareils électroniques",
    category: "Bricolage",
    price: "30€/h",
    rating: 4.8,
    numReviews: 15,
    location: "Bordeaux",
    imageUrl: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80",
    provider: {
      name: "Julien R.",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      rating: 4.9
    }
  },
  {
    id: 5,
    title: "Garde d'animaux à domicile",
    category: "Animaux",
    price: "15€/h",
    rating: 4.9,
    numReviews: 27,
    location: "Toulouse",
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    provider: {
      name: "Sophie B.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
      rating: 4.8
    }
  },
  {
    id: 6,
    title: "Cours particuliers de mathématiques",
    category: "Éducation",
    price: "25€/h",
    rating: 4.9,
    numReviews: 21,
    location: "Nantes",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    provider: {
      name: "Paul D.",
      avatar: "https://images.unsplash.com/photo-1531891570158-e71b35a485bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80",
      rating: 4.9
    }
  },
  {
    id: 7,
    title: "Aide aux courses pour personnes âgées",
    category: "Aide à domicile",
    price: "18€/h",
    rating: 4.7,
    numReviews: 19,
    location: "Lille",
    imageUrl: "https://images.unsplash.com/photo-1605057053015-e9b413cc05c7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
    provider: {
      name: "Claire M.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80",
      rating: 4.8
    }
  },
  {
    id: 8,
    title: "Montage et installation de meubles",
    category: "Bricolage",
    price: "28€/h",
    rating: 4.6,
    numReviews: 23,
    location: "Strasbourg",
    imageUrl: "https://images.unsplash.com/photo-1595830077435-dd4ceb28e515?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1025&q=80",
    provider: {
      name: "Antoine L.",
      avatar: "https://images.unsplash.com/photo-1542178243-bc20204b769f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      rating: 4.7
    }
  }
];

export const categories = [
  { id: 1, name: "Jardinage", icon: "🌱" },
  { id: 2, name: "Bricolage", icon: "🔨" },
  { id: 3, name: "Cuisine", icon: "🍳" },
  { id: 4, name: "Animaux", icon: "🐾" },
  { id: 5, name: "Déménagement", icon: "📦" },
  { id: 6, name: "Informatique", icon: "💻" },
  { id: 7, name: "Éducation", icon: "📚" },
  { id: 8, name: "Aide à domicile", icon: "🏠" },
  { id: 9, name: "Transport", icon: "🚗" },
  { id: 10, name: "Bien-être", icon: "🧘" }
];

export const testimonials = [
  {
    id: 1,
    text: "J'ai trouvé un jardinier incroyable grâce à cette plateforme. Service impeccable et prix raisonnable !",
    author: "Émilie R.",
    location: "Lyon",
    avatar: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1372&q=80"
  },
  {
    id: 2,
    text: "En tant que personne âgée, l'aide aux courses est vraiment précieuse. Je recommande vivement !",
    author: "Pierre D.",
    location: "Marseille",
    avatar: "https://images.unsplash.com/photo-1508341591423-4347099e1f19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&q=80"
  },
  {
    id: 3,
    text: "Les cours de cuisine à domicile ont transformé mes compétences culinaires. Expérience fantastique !",
    author: "Sophie M.",
    location: "Paris",
    avatar: "https://images.unsplash.com/photo-1535468850893-d6e543fbd7f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1528&q=80"
  }
];
