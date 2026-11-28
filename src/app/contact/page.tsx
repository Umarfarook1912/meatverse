import { StoreMap } from '@/components/contact/StoreMap';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { StaticForm } from '@/components/shared/StaticForm';
import { CONTACT_FIELDS, CONTACT_PLACEHOLDERS, COPY } from '@/constants/copy';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Contact', COPY.contactBody);

export default function ContactPage() {
  return (
    <>
      <PageWidth className="grid gap-10 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.contactEyebrow}</p>
          <DisplayTitle as="h1" lines={[{ text: COPY.contactTitle1, accent: false }, { text: COPY.contactTitle2, accent: true }]} />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted lg:text-base">{COPY.contactBody}</p>
          <dl className="mt-8 space-y-4">
            {CONTACT_PLACEHOLDERS.map((item) => (
              <div key={item.id}>
                <dt className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{item.label}</dt>
                <dd className="mt-1">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <StaticForm fields={CONTACT_FIELDS} submitLabel={COPY.sendMessage} notice={COPY.contactNotice} />
      </PageWidth>
      <PageWidth className="pb-16">
        <StoreMap />
      </PageWidth>
    </>
  );
}
