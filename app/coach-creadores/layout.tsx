// app/coach-creadores/layout.tsx
import { WhatsAppButton } from "@/components/shared/WhatsAppButton"

export default function CoachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <WhatsAppButton />
    </>
  )
}