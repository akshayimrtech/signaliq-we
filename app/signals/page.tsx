import { SignalsTable } from "@/components/SignalsTable";
import { Button, PageHeader } from "@/components/ui";

export default function Signals() {
  return (
    <>
      <PageHeader
        title="Signals"
        lead="Dated events at companies, each with its sources. Open one to check fit, find a contact and write the email."
        actions={
          <>
            <Button>Fetch now</Button>
            <Button>Add a signal</Button>
          </>
        }
      />
      <SignalsTable />
    </>
  );
}
