import { notFound } from "next/navigation";
import { PolicyMenu, PolicyShell, Section } from "@/components/policies/PolicyParts";
import { POLICIES, UPDATED } from "@/components/policies/policies";

export const dynamicParams = false;

export function generateStaticParams() {
  return POLICIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const policy = POLICIES.find((p) => p.slug === slug);
  return policy ? { title: `${policy.title} – GOGOCamping`, description: policy.short } : {};
}

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  const policy = POLICIES.find((p) => p.slug === slug);
  if (!policy) notFound();
  return (
    <PolicyShell title={policy.title} lead={policy.short}>
      <div className="lg:grid lg:grid-cols-[minmax(0,680px)_240px] lg:justify-between lg:gap-12">
        <article className="text-[16px] leading-[1.65]">
          {policy.sections.map((section) => <Section key={section.title} section={section} />)}
          <p className="mt-10 text-[14px] text-plan-ink/70">Last updated: {UPDATED}</p>
        </article>
        <nav aria-label="All policies" className="mt-14 border-t border-plan-ink/20 pt-8 lg:mt-9 lg:border-0 lg:pt-1">
          <PolicyMenu current={slug} />
        </nav>
      </div>
    </PolicyShell>
  );
}
