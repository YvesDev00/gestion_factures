import { Invoice } from "@/type";
import React from "react";

interface Props {
    invoice: Invoice;
    setInvoice: (invoice:Invoice) => void;
}

const VTAControl: React.FC<Props> = ({invoice, setInvoice}) => {
  
  const handleVTAChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInvoice({ ...invoice, 
            vatActive: e.target.checked,
            vatRate: e.target.checked ? invoice.vatRate : 0
         });
    };

    const handleVTAValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInvoice({ ...invoice, 
            vatRate: parseFloat(e.target.value)
         });
    };
    console.log(invoice)

    return (
    <div className="flex flex-col h-fit bg-base-200 p-5 rounded-xl mb-4md:mb:-0">
        <label htmlFor="" className="bloc text-sl font-black">TVA(%)</label>
        <input type="checkbox"
            className="toggle toggle-accent ml-2"
            checked={invoice?.vatActive}
            onChange={handleVTAChange}
            //onChange={(e) => setInvoice({...invoice!, vatActive: e.target.checked})}
        />
        {invoice?.vatActive && (
            <input type="number"
            value={invoice?.vatRate}
            className="input input-bordered w-20 mt-2"
            //onChange={(e) => setInvoice({...invoice!, vatRate: parseFloat(e.target.value)})}
            onChange={handleVTAValueChange}
            />
        )}
    </div>
  )
}   

export default VTAControl;