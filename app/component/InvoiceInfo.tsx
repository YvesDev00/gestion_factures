import { Invoice } from "@/type";
import React from "react";

interface Props {
    invoice: Invoice;
    setInvoice: (invoice:Invoice) => void;
}

const InvoiceInfo: React.FC<Props> = ({invoice, setInvoice}) => {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field: string) => {
        setInvoice({ ...invoice, [field]: e.target.value });
    };
    console.log(invoice)

    return (
    <div className="flex flex-col h-fit bg-base-200 p-5 rounded-xl mb-4md:mb:-0">
        <div className="space-y-4">
            <h2 className="badge badge-accent">Emmeteur</h2>
            <input type="text"
                className="input input-bordered w-full resize-none"
                placeholder="Nom de l'entreprise"
                value={invoice?.issuerName}
                required
                onChange={(e) => setInvoice({...invoice!, issuerName: e.target.value})}
                //onChange={(e) => handleInputChange(e, 'issuerName')}
            />
            <textarea
            value={invoice?.issuerAddress}
            placeholder="Adresse de l'entreprise"
            className="textarea textarea-bordered w-full resize-none h-30"
            aria-rowcount={5}
            required
            onChange={(e) => setInvoice({...invoice!, issuerAddress: e.target.value})}
            />

             <h2 className="badge badge-accent">Client</h2>
            <input type="text"
                className="input input-bordered w-full resize-none"
                placeholder="Nom de l'entreprise cliente"
                value={invoice?.clientName}
                required
                onChange={(e) => setInvoice({...invoice!, clientName: e.target.value})}
            />
            <textarea
            value={invoice?.clientAddress}
            placeholder="Adresse de l'entreprise cleinte"
            className="textarea textarea-bordered w-full resize-none h-30"
            aria-rowcount={5}
            required
            onChange={(e) => setInvoice({...invoice!, clientAddress: e.target.value})}
            />

             <h2 className="badge badge-accent">Date de la facture</h2>
            <input type="date"
                className="input input-bordered w-full resize-none"
                value={invoice?.dueDate}
                required
                onChange={(e) => setInvoice({...invoice!, dueDate: e.target.value})}
            />
        </div>
    </div>
  )
}   

export default InvoiceInfo;