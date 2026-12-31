import { Contact, PolicyShell } from "@/components/policies/PolicyParts";
import { GROUPS, UPDATED } from "@/components/policies/policies";

export const metadata = {
  title: "Policies – GOGOCamping | Booking, cancellation, refund, privacy and camp rules",
  description: "All GOGOCamping policies in one place: booking, payment, cancellation, refund, rescheduling, check-in, safety, weather, privacy and complaints.",
};

export default function PoliciesPage() {
  return (
    <PolicyShell title="Our policies" lead="What you can expect from us, and what we ask of you, before, during and after your stay.">
      {GROUPS.map((group) => (
        <section key={group.name} className="mt-12">
          <h2 className="font-serif text-[25px]">{group.name}</h2>
          <ul className="mt-3 border-t border-plan-ink/20">
            {group.policies.map(({ slug, title, short }) => (
              <li key={slug} className="border-b border-plan-ink/15">
                <a href={`/policies/${slug}/`} className="group grid gap-1 py-4 sm:grid-cols-[280px_1fr] sm:gap-8">
                  <span className="text-[16px] font-bold text-plan-moss underline-offset-4 group-hover:underline">{title}</span>
                  <span className="text-[15px] leading-[1.55] text-plan-ink/80">{short}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="mt-12 max-w-[680px]">
        <h2 className="font-serif text-[25px]">Questions about a policy</h2>
        <Contact />
        <p className="mt-4 text-[14px] text-plan-ink/70">Last updated: {UPDATED}</p>
      </section>
    </PolicyShell>
  );
}
