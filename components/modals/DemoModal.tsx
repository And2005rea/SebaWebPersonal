// components/modals/DemoModal.tsx
"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useModal } from "@/lib/hooks/useModal"

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description: string
  content?: React.ReactNode
}

export function DemoModal({
  isOpen,
  onClose,
  title,
  description,
  content
}: DemoModalProps) {
  const { openCalendly } = useModal()

  const handleContactClick = () => {
    onClose()
    openCalendly()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="mt-6 space-y-6">
          {content}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={handleContactClick}
            >
              Agenda una consulta
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={onClose}
            >
              Cerrar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}