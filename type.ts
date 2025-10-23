import { Invoice as PrismaInvoice } from "@prisma/client";
import { InvoiceLine } from "@prisma/client";

//import { Invoice as PrismaInvoice } from "./app/generated/prisma";

export interface Invoice extends PrismaInvoice {
  lines: InvoiceLine[];
}

export interface Totals {
  totalHT: number;
  totalVAT: number;
  totalTTC: number;
}
