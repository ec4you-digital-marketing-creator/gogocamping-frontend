import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/plan-your-visit/SiteFooter";
import { Container } from "@/components/plan-your-visit/ui";
import { BUSINESS, GROUPS } from "./policies";

const LINK = "font-semibold text-plan-moss underline underline-offset-2 hover:text-plan-rust";

/** Text in which [words](address) becomes a link. */
function Words({ children }) {
  return children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <a key={i} href={link[2]} className={LINK}>{link[1]}</a> : part;
  });
}

export function Contact() {
  const rows = [
    ["Business name", BUSINESS.legalName],
    ["Grievance Officer", BUSINESS.grievanceOfficer],
    ["Address", BUSINESS.address],
    ["GSTIN", BUSINESS.gstin],
  ].filter(([, value]) => value);
  return (
    <dl className="mt-4 grid gap-x-6 gap-y-2 rounded-[12px] bg-plan-sand p-5 text-[15px] sm:grid-cols-[150px_1fr]">
      {rows.map(([name, value]) => (
        <div key={name} className="contents"><dt className="font-semibold">{name}</dt><dd>{value}</dd></div>
      ))}
      <dt className="font-semibold">Email</dt>
      <dd><a href={`mailto:${BUSINESS.email}`} className={LINK}>{BUSINESS.email}</a></dd>
      <dt className="font-semibold">Phone / WhatsApp</dt>
      <dd><a href={`tel:${BUSINESS.phoneLink}`} className={LINK}>{BUSINESS.phone}</a></dd>
    </dl>
  );
}

export function Section({ section }) {
  return (
    <section className="mt-9">
      <h2 className="font-serif text-[23px] leading-[1.25]">{section.title}</h2>
      {section.text && <p className="mt-3"><Words>{section.text}</Words></p>}
      {section.list && (
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-plan-rust">
          {section.list.map((item) => <li key={item}><Words>{item}</Words></li>)}
        </ul>
      )}
      {section.table && (
        <table className="mt-4 w-full border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b-2 border-plan-ink/25">
              {section.table.head.map((cell) => <th key={cell} scope="col" className="w-1/2 py-2 pr-4 align-bottom font-semibold">{cell}</th>)}
            </tr>
          </thead>
          <tbody>
            {section.table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-plan-ink/15">
                {row.map((cell) => <td key={cell} className="py-3 pr-4 align-top">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {section.contact && <Contact />}
    </section>
  );
}

/** Every policy, in groups. */
export function PolicyMenu({ current }) {
  return GROUPS.map((group) => (
    <div key={group.name} className="mb-6">
      <p className="text-[13px] font-semibold text-plan-ink/65">{group.name}</p>
      <ul className="mt-1">
        {group.policies.map(({ slug, title }) => (
          <li key={slug}>
            <a
              href={`/policies/${slug}/`}
              aria-current={slug === current ? "page" : undefined}
              className={`block py-[6px] text-[14.5px] leading-[1.35] ${slug === current ? "font-bold text-plan-rust" : "hover:text-plan-rust"}`}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  ));
}

export function PolicyShell({ title, lead, children }) {
  return (
    <>
      <SiteNav variant="solid" />
      <main className="pb-24">
        <div className="bg-plan-sand py-12 sm:py-16">
          <Container>
            <h1 className="max-w-[760px] font-serif text-[36px] leading-[1.12] tracking-[-0.015em] sm:text-[46px]">{title}</h1>
            <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-plan-ink/80">{lead}</p>
          </Container>
        </div>
        <Container>{children}</Container>
      </main>
      <SiteFooter />
    </>
  );
}
