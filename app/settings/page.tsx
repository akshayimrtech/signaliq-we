import { Bot, Cable, Mail, PhoneCall, Radar, Users, type LucideIcon } from "lucide-react";
import { Button, IconTile, Mono, Note, PageHeader, Section, Status, Table, card, cx, td, th } from "@/components/ui";
import { callRules, mailbox, people, providers, signalTypeRows } from "@/lib/modules";

const nav: [string, string, LucideIcon][] = [
  ["types", "Signal types", Radar],
  ["providers", "Contact providers", Bot],
  ["mailbox", "Mailboxes", Mail],
  ["calling", "AI calling", PhoneCall],
  ["crm", "CRM", Cable],
  ["people", "People and roles", Users],
];

export default function Settings() {
  return (
    <>
      <PageHeader title="Settings" lead="What the system looks for, who it may contact, how it sends, and who can do what." />

      <div className="grid gap-5 lg:grid-cols-[190px_minmax(0,1fr)]">
        <nav aria-label="Settings sections" className="hidden lg:block">
          <ul className="sticky top-6 grid gap-0.5 text-[13px]">
            {nav.map(([id, label, Icon]) => (
              <li key={id}>
                <a href={`#${id}`} className="flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-ink/80 transition-colors duration-150 hover:bg-wash hover:text-ink">
                  <Icon size={15} strokeWidth={1.8} className="text-faint" aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid min-w-0 content-start gap-5">
          <Section id="types" title="Signal types" aside="A type is data. Adding one needs no code.">
            <Table min={760}>
              <thead>
                <tr>
                  <th className={th}>Type</th>
                  <th className={th}>Version</th>
                  <th className={th}>Examples</th>
                  <th className={th}>Contact first</th>
                  <th className={th}>Fresh for</th>
                  <th className={th}></th>
                </tr>
              </thead>
              <tbody>
                {signalTypeRows.map((t) => (
                  <tr key={t.name}>
                    <td className={td}>
                      <span className="text-[14px] leading-snug font-semibold tracking-[-0.005em]">{t.name}</span>
                      <div className="mt-1">
                        <Status tone="verified">{t.state}</Status>
                      </div>
                    </td>
                    <td className={cx(td, "num")}>v{t.version}</td>
                    <td className={cx(td, "num")}>{t.examples}</td>
                    <td className={cx(td, "max-w-[220px]")}>{t.roles}</td>
                    <td className={cx(td, "num whitespace-nowrap")}>{t.window}</td>
                    <td className={cx(td, "text-right whitespace-nowrap")}>
                      <Button variant="link">Edit and test</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="mt-3">
              <Button>Add a signal type</Button>
            </div>
          </Section>

          <Section id="providers" title="Contact providers" aside="Keys are stored encrypted and never shown again">
            <Table min={600}>
              <thead>
                <tr>
                  <th className={th}>Provider</th>
                  <th className={th}>Used for</th>
                  <th className={th}>State</th>
                  <th className={th}></th>
                </tr>
              </thead>
              <tbody>
                {providers.map((p) => (
                  <tr key={p.name}>
                    <td className={cx(td, "font-medium")}>{p.name}</td>
                    <td className={td}>{p.does}</td>
                    <td className={td}>
                      <Status tone={p.state === "Connected" ? "verified" : "neutral"}>{p.state}</Status>
                      <div className="mt-1 text-[12px] text-faint">{p.detail}</div>
                    </td>
                    <td className={cx(td, "text-right whitespace-nowrap")}>
                      {p.state === "Connected" ? <Button variant="link">Manage</Button> : <Button variant="soft">Connect</Button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>

          <Section id="mailbox" title="Mailboxes" aside="Each person sends from their own mailbox">
            <div className={cx(card, "flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]")}>
              <span className="flex items-center gap-3">
                <IconTile icon={Mail} tone="verified" size={36} />
                <span>
                  <span className="block font-semibold">{mailbox.address}</span>
                  <span className="block text-[12.5px] text-muted">Gmail</span>
                </span>
              </span>
              <Status tone="verified">{mailbox.checks.join(", ")} pass</Status>
              <span className="text-muted">
                Daily limit <span className="num text-ink">{mailbox.limit}</span>
              </span>
              <span className="text-muted">
                Bounce rate <span className="num text-ink">{mailbox.bounce}</span>
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-[12px] text-faint">
              Sending is blocked while a domain check fails. A mailbox is paused when its bounce rate passes the threshold. Gmail, Outlook and SMTP with IMAP are supported.
            </p>
            <div className="mt-3">
              <Button>Connect a mailbox</Button>
            </div>
          </Section>

          <Section id="calling" title="AI calling" aside="Off in every country until its rule is recorded">
            <Table min={480}>
              <thead>
                <tr>
                  <th className={th}>Country</th>
                  <th className={th}>Calling</th>
                  <th className={th}>Why</th>
                  <th className={th}></th>
                </tr>
              </thead>
              <tbody>
                {callRules.map((c) => (
                  <tr key={c.country}>
                    <td className={cx(td, "font-medium")}>{c.country}</td>
                    <td className={td}>
                      <Status>{c.state}</Status>
                    </td>
                    <td className={cx(td, "text-muted")}>{c.basis}</td>
                    <td className={cx(td, "text-right whitespace-nowrap")}>
                      <Button variant="soft">Record the rule</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="mt-3 max-w-2xl">
              <Note tone="signal">
                A rule needs the legal basis, the consent requirement, the registry to check, permitted hours and the disclosure text, with who approved it and when.
              </Note>
            </div>
          </Section>

          <Section id="crm" title="CRM" aside="Groundwork only in this build">
            <p className="pb-2.5">
              <Status>Not connected</Status>
            </p>
            <p className="max-w-2xl text-[13px] leading-relaxed text-muted">
              Companies, contacts, opportunities, proposals and activities each carry an external ID and a last-synced time, so a CRM can be connected later without changing anything else. Field mapping and sync direction are set here once a connector exists.
            </p>
          </Section>

          <Section id="people" title="People and roles">
            <Table min={520}>
              <thead>
                <tr>
                  <th className={th}>Person</th>
                  <th className={th}>Role</th>
                  <th className={th}>Owns</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p.name}>
                    <td className={cx(td, "font-medium")}>
                      <span className="flex items-center gap-2.5">
                        <Mono name={p.name} size={28} round />
                        {p.name}
                      </span>
                    </td>
                    <td className={td}>{p.role}</td>
                    <td className={td}>{p.owns}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="mt-3 text-[12px] text-faint">A company has one owner across every channel. Fees and costing are visible to managers and the commercial owner only.</p>
          </Section>
        </div>
      </div>
    </>
  );
}
