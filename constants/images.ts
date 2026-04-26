import type { ImageSourcePropType } from 'react-native';

/**
 * All in-app photography is bundled under assets/images/app/ for offline use.
 * Files are unique JPEGs; remote metadata was stripped at build (exiftool).
 */
export const AppImages = {
  onboarding1: require('../assets/images/app/onboarding-01-hero.jpg'),
  onboarding2: require('../assets/images/app/onboarding-02-logistics.jpg'),
  onboarding3: require('../assets/images/app/onboarding-03-team.jpg'),
  homeHero: require('../assets/images/app/home-hero-wholesale.jpg'),
  productP1: require('../assets/images/app/product-p1-bulk-dry-goods.jpg'),
  productP2: require('../assets/images/app/product-p2-storage-display.jpg'),
  productP3: require('../assets/images/app/product-p3-packaging.jpg'),
  productP4: require('../assets/images/app/product-p4-seasonal-pallets.jpg'),
  serviceS1: require('../assets/images/app/service-s1-onboarding.jpg'),
  serviceS2: require('../assets/images/app/service-s2-planning.jpg'),
  serviceS3: require('../assets/images/app/service-s3-recurring-orders.jpg'),
  serviceS4: require('../assets/images/app/service-s4-priority-despatch.jpg'),
  blogB1: require('../assets/images/app/blog-b1-documentation.jpg'),
  blogB2: require('../assets/images/app/blog-b2-lead-times.jpg'),
  blogB3: require('../assets/images/app/blog-b3-packaging.jpg'),
} as const satisfies Record<string, ImageSourcePropType>;

export type AppImageKey = keyof typeof AppImages;
