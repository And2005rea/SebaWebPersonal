// hooks/useContactForm.ts
import { useState } from 'react'
import { useToast } from "@/components/ui/use-toast"
import { contactFormSchema, type ContactFormData } from '@/lib/validators/contact'
import { sendEmail } from '@/lib/email'

export function useContactForm() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: ContactFormData) => {
    try {
      setIsLoading(true)
      
      const validatedData = contactFormSchema.parse(data)
      await sendEmail(validatedData)
      
      toast({
        title: "Mensaje enviado",
        description: "Te responderé a la brevedad. ¡Gracias por contactarte!",
      })

      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Error de validación",
          description: error.errors[0].message,
          variant: "destructive",
        })
      } else {
        toast({
          title: "Error",
          description: "Hubo un problema al enviar el mensaje. Por favor, intenta nuevamente.",
          variant: "destructive",
        })
      }
      return false
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isLoading,
    handleSubmit,
  }
}