import { Router } from 'express';
import { createInvoice, getInvoices, getInvoiceById } from '../controllers/invoiceController';

const router = Router();

router.post('/', createInvoice);
router.get('/', getInvoices);
router.get('/:id', getInvoiceById);

export default router;
