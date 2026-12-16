import NdrWorkspaceApp from "@/components/ndr/NdrWorkspaceApp";

export const metadata = {
  title: "EliteERP — Customer Service NDR (Delivery Follow-up)",
  description:
    "Non-Delivery Report (NDR) delivery follow-up workspace for verifying customer instructions, courier tracking, and case ownership.",
};

export default function NonDeliveryPage() {
  return <NdrWorkspaceApp />;
}
