import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Create Invoice
export const createInvoice = async (req: Request, res: Response) => {
  try {
    const {
      customerName,
      customerPhone,
      customerAddress,
      invoiceNumber,
      invoiceDate,
      paymentMethod,
      tax,
      discount,
      subtotal,
      total,
      items
    } = req.body;

    // Basic validation
    if (!customerName || !invoiceNumber || !invoiceDate || !items || items.length === 0) {
      return res.status(400).json({ error: 'Missing required fields or items' });
    }

    const invoice = await prisma.invoice.create({
      data: {
        customerName,
        customerPhone,
        customerAddress,
        invoiceNumber,
        invoiceDate,
        paymentMethod,
        tax: parseFloat(tax),
        discount: parseFloat(discount),
        subtotal: parseFloat(subtotal),
        total: parseFloat(total),
        items
      }
    });

    res.status(201).json({ message: 'Invoice saved successfully', invoice });
  } catch (error) {
    console.error('Error creating invoice:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get all invoices
export const getInvoices = async (req: Request, res: Response) => {
  try {
    const invoices = await prisma.invoice.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(invoices);
  } catch (error) {
    console.error('Error fetching invoices:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get single invoice by ID
export const getInvoiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const invoice = await prisma.invoice.findUnique({
      where: { id: parseInt(id as string) }
    });
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    console.error('Error fetching invoice:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
