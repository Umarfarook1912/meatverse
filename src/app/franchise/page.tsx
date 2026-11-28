import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { StaticForm } from '@/components/shared/StaticForm';
import { COPY, ENQUIRY_FIELDS } from '@/constants/copy';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Franchise', COPY.franchiseBody);

export default function FranchisePage() {
  return (
    <PageWidth className="grid gap-10 py-12 lg:grid-cols-2 lg:py-16">
      <div>
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.franchiseEyebrow}</p>
        <DisplayTitle as="h1" lines={[{ text: COPY.franchiseTitle1, accent: false }, { text: COPY.franchiseTitle2, accent: true }]} />
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted lg:text-base">{COPY.franchiseBody}</p>
      </div>
      <StaticForm fields={ENQUIRY_FIELDS} submitLabel={COPY.sendEnquiry} notice={COPY.franchiseNotice} />
    </PageWidth>
  );
}
