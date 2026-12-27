import { Button, PageHeader, Section, Stat, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { projectRows } from "@/lib/modules";

const permissionTone: Record<string, Tone> = { "Name the client": "verified", Anonymise: "sky", "Do not reference": "alert" };

export default function Projects() {
  return (
    <>
      <PageHeader
        title="Projects"
        lead="Completed work, used as the reference in an email or a proposal. A project is cited only as far as its naming permission allows, and only for what the record says."
        actions={
          <>
            <Button>Import from Excel or CSV</Button>
            <Button variant="primary">Add a project</Button>
          </>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat flat tone="brand" label="Projects on record" value={projectRows.length} note="Each one a possible reference" />
        <Stat flat tone="verified" label="Client can be named" value={projectRows.filter((p) => p.permission === "Name the client").length} note="Named in emails" />
        <Stat flat tone="sky" label="Times cited" value={projectRows.reduce((n, p) => n + p.cited, 0)} note="In emails and proposals" />
        <Stat flat tone="verified" label="Replies after a citation" value={projectRows.reduce((n, p) => n + p.replies, 0)} note="Across all projects" />
      </div>

      <Section title="Project Database" aside={`${projectRows.length} projects`}>
        <Table min={940}>
          <thead>
            <tr>
              <th className={th}>Project</th>
              <th className={th}>Client</th>
              <th className={th}>Service</th>
              <th className={th}>Where</th>
              <th className={th}>Year</th>
              <th className={th}>In emails</th>
              <th className={cx(th, "text-right")}>Cited</th>
              <th className={cx(th, "text-right")}>Replies</th>
            </tr>
          </thead>
          <tbody>
            {projectRows.map((p) => (
              <tr key={p.id}>
                <td className={cx(td, "max-w-[300px]")}>
                  <div className="text-[14px] leading-snug font-semibold tracking-[-0.005em]">{p.title}</div>
                  <div className="mt-0.5 text-[12px] text-faint">
                    <span className="num">{p.id}</span>, {p.industry}
                  </div>
                </td>
                <td className={td}>{p.client}</td>
                <td className={cx(td, "max-w-[170px]")}>{p.service}</td>
                <td className={td}>{p.geography}</td>
                <td className={cx(td, "num")}>{p.year}</td>
                <td className={td}>
                  <Status tone={permissionTone[p.permission]}>{p.permission}</Status>
                </td>
                <td className={cx(td, "num text-right")}>{p.cited}</td>
                <td className={cx(td, "text-right")}>{p.replies > 0 ? <Status tone="verified">{p.replies}</Status> : <span className="num text-faint">0</span>}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <p className="mt-3 max-w-3xl text-[12px] text-faint">
          An anonymised project appears in an email as a description, such as “a hospital group in India”. A project marked do not reference is matched for learning but never cited.
        </p>
      </Section>
    </>
  );
}
