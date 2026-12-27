import { Button, PageHeader, Section, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { projectRows } from "@/lib/modules";

const permissionTone: Record<string, Tone> = { "Name the client": "verified", Anonymise: "ink", "Do not reference": "alert" };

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
                  <div className="font-serif text-[16.5px] leading-snug">{p.title}</div>
                  <div className="text-[12px] text-faint">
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
                <td className={cx(td, "num text-right font-semibold")}>{p.replies}</td>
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
