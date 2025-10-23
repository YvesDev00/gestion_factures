'use client'

import Image from "next/image";


import Wrapper from "./component/wrapper";
import { Layers } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { createEmptyInvoice, getInvoicesByEmail } from "./action";
import confeti from "canvas-confetti";
import { Invoice } from "@/type";
import InvoiceComponent from "./component/invoiceComponent";

export default function Home() {
  const {user} = useUser()
  const [invoices, setInvoiceName] = useState("")
  const [isNameValid, setIsNameValid] = useState(false)
  const email = user?.primaryEmailAddress?.emailAddress as string
  const [invoicesList, setInvoicesList] = useState<Invoice[]>([])

  const fetchInvoices = async () => {
    try {
      const data = await getInvoicesByEmail(email)
      if(data){
        setInvoicesList(data)
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {setIsNameValid(invoices.length <= 20)} , [invoices])
  useEffect(() => {if(email) fetchInvoices()} , [email])
  

  const handleCreateInvoice = async () => {
    // Appel à l'API pour créer une nouvelle facture
    try {
      if(email){
        await createEmptyInvoice(email, invoices);
      }
      const modal = document.getElementById('my_modal_3') as HTMLDialogElement;
      modal.close();
      fetchInvoices()
      setInvoiceName("")
      confeti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 9999,
      })
    } catch (error) {
      console.error('Erreur lors de la création de la facture:', error);
    }
  }

  return (
    <Wrapper>
      <div className="flex flex-col space-y-4">
        <h1 className="text-3xl font-bold">Factures</h1>
        <div className="grid md:grid-cols-3 gap-4">
                  <div className="cursor-pointer border border-accent rounded-xls flex flex-col justify-center items-center" onClick={()=>(document.getElementById('my_modal_3') as HTMLDialogElement) .showModal()}>
                    <div className="font-bold text-accent">Créer une facture

                    </div>
                    <div className='bg-accent-content text-accent  rounded-full p-2 mt-2'>
                        <Layers className='h-6 w-6' />
                    </div>
                  </div>
                  {/* liste des factures */}
                  <div className="cursor-pointer border border-accent rounded-xls flex flex-col justify-center items-center" onClick={()=>(document.getElementById('my_modal_3') as HTMLDialogElement) .showModal()}>
                    <div className="font-bold text-accent">Créer une facture

                    </div>
                    <div className='bg-accent-content text-accent  rounded-full p-2 mt-2'>
                        <Layers className='h-6 w-6' />
                    </div>
                  </div>

                  {invoicesList.length > 0 && (invoicesList.map((invoice, index) => (
                    <div key={index}>
                      <InvoiceComponent invoice={invoice} index={0}/>
                    </div>
                  )))}

        </div>

        {/* <button className="btn" onClick={()=>(document.getElementById('my_modal_3') as HTMLDialogElement) .showModal()}>open modal</button> */}
        <dialog id="my_modal_3" className="modal">
          <div className="modal-box text-black">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <h3 className="font-bold text-lg">Nouvelle Facture!</h3>
            <input type="text" 
            placeholder="Nom de la facture (min 20caractères)"
            className="input input-bordered w-full my-4"
            value={invoices}
            onChange={(e)=> {setInvoiceName(e.target.value)}}
            maxLength={20}
            />
            {/* {!isNameValid && invoices.length >19 && <p className="text-red-500">Le nom ne doit pas contenir plus  20 caractères</p>} */}
            {!isNameValid && <p className="text-red-500">Le nom ne doit pas contenir plus  20 caractères</p>}

            <button 
              className="btn btn-accent" 
              disabled={!isNameValid || invoices.length ===0}
              onClick={handleCreateInvoice}
              >
              Créer
            </button>
            
          </div>
        </dialog>
      </div>

      {/* You can open the modal using document.getElementById('ID').showModal() method */}

    </Wrapper>
  );
}
