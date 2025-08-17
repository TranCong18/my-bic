import axios from "axios";

const API_URL = "http://localhost:8080/api/admin/invoices"; // đổi theo BE của bạn

export interface Invoice {
  invoice_id: number;
  product_name: string;
  status: string;
  created_at: string;
  insurance_start: string;
  insurance_end: string;
}

export const getInvoices = async (): Promise<Invoice[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getInvoiceDetail = async (id: number): Promise<Invoice> => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const createInvoice = async (invoice: Partial<Invoice>) => {
  const res = await axios.post(API_URL, invoice);
  return res.data;
};

export const updateInvoice = async (id: number, invoice: Partial<Invoice>) => {
  const res = await axios.put(`${API_URL}/${id}`, invoice);
  return res.data;
};

export const deleteInvoice = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const updateInvoiceStatus = async (id: number, status: string) => {
  const res = await axios.patch(`${API_URL}/${id}/status`, { status });
  return res.data;
};
