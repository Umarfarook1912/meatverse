import { COPY } from '@/constants/copy';
import { MAP_EMBED_SRC } from '@/constants/site';

export function StoreMap() {
  return (
    <iframe
      title={COPY.mapTitle}
      src={MAP_EMBED_SRC}
      className="h-[360px] w-full rounded-2xl border border-neon/30 grayscale-[30%] lg:h-[450px]"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}
