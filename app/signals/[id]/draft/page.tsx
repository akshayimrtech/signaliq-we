import { notFound } from "next/navigation";
import { DraftWorkspace } from "@/components/DraftWorkspace";
import { StepRail } from "@/components/StepRail";
import { PageHeader } from "@/components/ui";
import { details, draft, getSignal } from "@/lib/data";

export function generateStaticParams() {
  return [{ id: draft.signalId }];
}

export default async function DraftPage(props: PageProps<"/signals/[id]/draft">) {
  const { id } = await props.params;
  const signal = getSignal(id);
  const detail = details[id];
  if (!signal || !detail || id !== draft.signalId) notFound();

  return (
    <>
      <PageHeader
        crumb={{ label: signal.company, href: `/signals/${id}` }}
        title="Draft and approval"
        lead="Check the email against its evidence, choose the follow-ups, then approve. Nothing is sent without your approval."
      />
      <StepRail stage={signal.stage} />
      <DraftWorkspace detail={detail} />
    </>
  );
}
