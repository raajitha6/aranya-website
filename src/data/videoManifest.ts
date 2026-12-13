export type VideoAssetKey = 'heroDrone' | 'farmerMilking' | 'farmTransport' | 'vehicleUnloading' | 'factoryProcessing';

interface VideoAssetSpec {
  key: VideoAssetKey;
  filename: string;
  src: string;
  webmSrc?: string;
  mobileSrc?: string;
  poster: string;
  objectPosition: string;
  alt: string;
}

function asset(
  key: VideoAssetKey,
  filename: string,
  slug: string,
  objectPosition: string,
  alt: string
): VideoAssetSpec {
  return {
    key, filename, objectPosition, alt,
    src: `/story/web/${slug}.mp4`,
    poster: `/story/web/${slug}.webp`,
  };
}

export const VIDEO_MANIFEST = {
  heroDrone: {
    ...asset('heroDrone', 'Aerial_drone_video_of_factory.mp4', 'origin', '53% 50%', 'Aerial view of a dairy facility surrounded by farmland.'),
    mobileSrc: '/story/web/origin-mobile.mp4',
  },
  farmerMilking: asset('farmerMilking', 'Farmer_milking_buffalo_in_dairy.mp4', 'source', '54% 51%', 'A farmer crouches beside a buffalo in the dairy shed.'),
  farmTransport: asset('farmTransport', 'Van_transporting_milk_from_farm_13d766f1_1080p.mp4', 'transport', '54% 52%', 'The Aranya van carries milk containers from the farm toward the facility.'),
  vehicleUnloading: asset('vehicleUnloading', 'Delivery_van_unloading_milk_at_1505651d_1080p.mp4', 'arrival', '57% 50%', 'The van arrives at the dairy facility, where a worker pours milk into a steel vessel.'),
  factoryProcessing: asset('factoryProcessing', 'Milk_factory_processing_and_pack\u2026_d03b967d_1080p.mp4', 'factory', '57% 50%', 'Inside the dairy facility, staff work around steel tanks, controls, and packing stations.'),
} satisfies Record<VideoAssetKey, VideoAssetSpec>;
