import homeBg from '../assets/home-bg-hero.jpeg';
import profilBg from '../assets/profil-bg-hero.jpeg';
import wisataBg from '../assets/wisata-bg-hero.jpeg';
import armadaBg from '../assets/armada-bg-hero.jpeg';
import galeriBg from '../assets/galeri-bg-hero.jpeg';
import reservasiBg from '../assets/reservasi-bg-hero.jpeg';

import owner1 from '../assets/owner1.jpeg';
import owner2 from '../assets/owner2.jpeg';
import logo from '../assets/logo.png';

import wisata1 from '../assets/wisata1.jpeg';
import wisata2 from '../assets/wisata2.jpeg';
import wisata3 from '../assets/wisata3.jpeg';

import a1_1 from '../assets/armada1-1.jpeg';
import a1_2 from '../assets/armada1-2.jpeg';
import a1_3 from '../assets/armada1-3.jpeg';
import a1_4 from '../assets/armada1-4.jpeg';
import a2_1 from '../assets/armada2-1.jpeg';
import a2_2 from '../assets/armada2-2.jpeg';
import a2_3 from '../assets/armada2-3.jpeg';
import a2_4 from '../assets/armada2-4.jpeg';
import a3_1 from '../assets/armada3-1.jpeg';
import a3_2 from '../assets/armada3-2.jpeg';
import a3_3 from '../assets/armada3-3.jpeg';
import a3_4 from '../assets/armada3-4.jpeg';

import g1 from '../assets/galeri1.jpeg';
import g2 from '../assets/galeri2.jpeg';
import g3 from '../assets/galeri3.jpeg';
import g4 from '../assets/galeri4.jpeg';
import g5 from '../assets/galeri5.jpeg';
import g6 from '../assets/galeri6.jpeg';
import g7 from '../assets/galeri7.jpeg';
import g8 from '../assets/galeri8.jpeg';
import g9 from '../assets/galeri9.jpeg';
import g10 from '../assets/galeri10.jpeg';
import g11 from '../assets/galeri11.jpeg';
import g12 from '../assets/galeri12.jpeg';

export const HERO_IMAGES = {
  home: homeBg,
  profil: profilBg,
  wisata: wisataBg,
  armada: armadaBg,
  galeri: galeriBg,
  reservasi: reservasiBg,
};

export const OWNER_IMAGES = [owner1, owner2];

export const LOGO = logo;

export const TOUR_DATA = [
  {
    id: 'bali',
    name: 'Wisata Bali',
    image: wisata1,
    price: 'IDR 3,500,000',
    route: 'Denpasar, Ubud, Kuta, Nusa Penida',
    accommodation: 'Hotel Bintang 3',
    description:
      'Bali, dengan pantainya yang terkenal dan budayanya yang kaya, menawarkan pengalaman wisata yang tak terlupakan.',
  },
  {
    id: 'lombok',
    name: 'Wisata Lombok',
    image: wisata2,
    price: 'IDR 4,200,000',
    route: 'Mataram, Senggigi, Gili Trawangan',
    accommodation: 'Resort Pinggir Pantai',
    description:
      'Lombok menawarkan pesona yang berbeda dengan panorama alam yang menakjubkan dan pantai yang belum terjamah.',
  },
  {
    id: 'yogyakarta',
    name: 'Wisata Yogyakarta',
    image: wisata3,
    price: 'IDR 2,800,000',
    route: 'Candi Borobudur, Malioboro, Keraton',
    accommodation: 'Homestay Tradisional',
    description:
      'Yogyakarta, kota penuh sejarah dan budaya, memberikan pengalaman unik dengan pemandangan Candi dan budaya Jawa.',
  },
];

export const ARMADA_DATA = [
  {
    id: 'hiace',
    name: 'Hiace Primio',
    type: 'Van',
    capacity: '14 Penumpang',
    services: 'Snack, Air Mineral, Karaoke',
    features: 'AC, Free Wi-Fi, TV LED, Reclining Seat',
    images: [a1_1, a1_2, a1_3, a1_4],
  },
  {
    id: 'elf',
    name: 'Isuzu Elf',
    type: 'Minibus',
    capacity: '19 Penumpang',
    services: 'Snack, Air Mineral',
    features: 'AC, TV Karaoke, Reclining Seat',
    images: [a2_1, a2_2, a2_3, a2_4],
  },
  {
    id: 'bigbus',
    name: 'Big Bus',
    type: 'Bus Pariwisata',
    capacity: '50 Penumpang',
    services: 'Snack, Makanan, Air Mineral',
    features: 'AC, Free Wi-Fi, TV LED, Karaoke',
    images: [a3_1, a3_2, a3_3, a3_4],
  },
];

export const GALLERY_IMAGES = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12];
