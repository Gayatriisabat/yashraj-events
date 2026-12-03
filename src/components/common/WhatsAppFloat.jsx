import { useEffect, useRef, useState } from "react"
import { MessageCircle, X } from "lucide-react"
import { EnquiryForm } from "../forms/EnquiryForm"

export function WhatsAppFloat() {
  const dialogRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
    document.documentElement.classList.toggle("has-modal", isOpen)
    return () => document.documentElement.classList.remove("has-modal")
  }, [isOpen])

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) setIsOpen(false)
  }

  return (
    <>
      <button className="whatsapp-float" type="button" onClick={() => setIsOpen(true)} aria-haspopup="dialog" aria-label="Start an event enquiry">
        <MessageCircle size={21} aria-hidden="true" /><span>Enquire</span>
      </button>
      <dialog ref={dialogRef} className="enquiry-modal" aria-labelledby="enquiry-modal-title" onClose={() => setIsOpen(false)} onClick={handleBackdropClick}>
        <div className="enquiry-modal__panel">
          <button className="enquiry-modal__close" type="button" onClick={() => setIsOpen(false)} aria-label="Close enquiry form"><X size={18} aria-hidden="true" /></button>
          {isOpen && <EnquiryForm formId="enquiry-modal-form" headingId="enquiry-modal-title" />}
        </div>
      </dialog>
    </>
  )
}
