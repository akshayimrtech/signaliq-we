import { Button, Note, PageHeader, Section, Status, Table, cx, td, th } from "@/components/ui";
import { callRules, mailbox, people, providers, signalTypeRows } from "@/lib/modules";

const nav = [
  ["types", "Signal types"],
  ["providers", "Contact providers"],
  ["mailbox", "Mailboxes"],
  ["calling", "AI calling"],
  ["crm", "CRM"],
  ["people", "People and roles"],
];

export default function Settings() {
  return (
    <>
      <PageHeader title="Settings" lead="What the system looks for, who it may contact, how it sends, and who can do what." />

      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[168px_minmax(0,1fr)]">
        <nav aria-label="Settings sections" className="hidden lg:block">
          <ul className="sticky top-6 border-t-2 border-ink pt-2 text-[13px]">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-1 decoration-rule-strong underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid min-w-0 content-start gap-10">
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
                      <span className="font-serif text-[17px] leading-snug">{t.name}</span>
                      <div>
                        <Status tone="verified">{t.state}</Status>
                      </div>
                    </td>
                    <td className={cx(td, "num")}>{t.version}</td>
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
                      <div className="text-[12px] text-faint">{p.detail}</div>
                    </td>
                    <td className={cx(td, "text-right whitespace-nowrap")}>
                      <Button variant="link">{p.state === "Connected" ? "Manage" : "Connect"}</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>

          <Section id="mailbox" title="Mailboxes" aside="Each person sends from their own mailbox">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-rule py-2.5 text-[13px]">
              <span className="font-medium">{mailbox.address}</span>
              <span className="text-muted">Gmail</span>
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
                      <Button variant="link">Record the rule</Button>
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
            <p className="max-w-2xl py-2 text-[13px]">
              <Status>Not connected</Status>
            </p>
            <p className="max-w-2xl text-[13px] text-muted">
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
                    <td className={cx(td, "font-medium")}>{p.name}</td>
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
