import { homeCopy } from '../i18n/home/en';

export const GOOGLE_PLAY_DOWNLOAD_URL =
  'https://play.google.com/store/apps/details?id=com.dong.multirun';

export const featureImages = [
  '/multi_run_1.webp',
  '/multi_run_2.webp',
  '/multi_run_3.webp',
  '/multi_run_4.webp',
] as const;

export const testimonialProfiles = [
  { avatar: '/avatars/alex.jpg', name: 'Alex' },
  { avatar: '/avatars/linda.jpg', name: 'Linda' },
  { avatar: '/avatars/sam.jpg', name: 'Sam' },
  { avatar: '/avatars/emily.jpg', name: 'Emily' },
] as const;

export const features = homeCopy.features.items.map((item, index) => ({
  img: featureImages[index],
  ...item,
}));

export const faqs = homeCopy.faq.items;

export const testimonials = homeCopy.testimonials.items.map((item, index) => ({
  ...testimonialProfiles[index],
  text: item.text,
}));
