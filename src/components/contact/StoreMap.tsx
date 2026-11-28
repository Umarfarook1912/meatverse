import { COPY } from '@/constants/copy';
import { MAP_EMBED_SRC } from '@/constants/site';

export function StoreMap() {
  return (
    <iframe
      title={COPY.mapTitle}
      src={MAP_EMBED_SRC}
      className="h-[450px] w-full rounded-2xl border border-lime/40"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  );
}
