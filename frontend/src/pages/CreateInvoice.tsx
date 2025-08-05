import React, { useState, useEffect } from "react";
// import html2pdf from "html2pdf.js";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "../assets/css/style.css";
import "../assets/css/style-preset.css";


interface InvoiceItem {
  id: number;
  name: string;
  description: string;
  qty: number;
  rate: number;
  amount: number;
}

const CreateInvoice: React.FC = () => {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: 1, name: "", description: "", qty: 1, rate: 0, amount: 0 },
  ]);
  const [tax, setTax] = useState(5);
  const [discount, setDiscount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);

  useEffect(() => {
    const newSubtotal = items.reduce((sum, item) => sum + item.qty * item.rate, 0);
    const taxAmount = (newSubtotal * tax) / 100;
    const total = newSubtotal + taxAmount - discount;
    setSubtotal(newSubtotal);
    setGrandTotal(total);
  }, [items, tax, discount]);

  const updateItem = (id: number, field: keyof InvoiceItem, value: string | number) => {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, [field]: value, amount: item.qty * item.rate } : item
    );
    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([...items, { id: items.length + 1, name: "", description: "", qty: 1, rate: 0, amount: 0 }]);
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  // const handleDownloadPDF = () => {
  //   const element = document.getElementById("invoiceContainer");
  //   if (element) {
  //     html2pdf().from(element).save("invoice.pdf");
  //   }
  // };

  const handleSaveInvoice = async () => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/invoices`, {
        customerName,
        customerPhone,
        customerAddress,
        invoiceNumber,
        invoiceDate,
        paymentMethod,
        tax,
        discount,
        subtotal,
        total: grandTotal,
        items
      });
      alert("Invoice saved successfully!");
      console.log(response.data);
    } catch (error) {
      alert("Error saving invoice");
      console.error(error);
    }
  };

  return (
    <div className="container-fluid py-3" id="invoiceContainer">
      <h2 className="mb-4">Create Invoice</h2>

      {/* Customer Details */}
      <div className="card mb-3">
        <div className="card-header">Customer Details</div>
        <div className="card-body row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label">Customer Name</label>
            <input
              type="text"
              className="form-control"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label">Phone</label>
            <input
              type="text"
              className="form-control"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label">Address</label>
            <input
              type="text"
              className="form-control"
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Invoice Details */}
      <div className="card mb-3">
        <div className="card-header">Invoice Details</div>
        <div className="card-body row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label">Invoice Number</label>
            <input
              type="text"
              className="form-control"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label">Invoice Date</label>
            <input
              type="date"
              className="form-control"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label">Payment Method</label>
            <select
              className="form-select"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>
          </div>
        </div>
      </div>

      {/* Invoice Items */}
      <div className="card mb-3">
        <div className="card-header">Invoice Items</div>
        <div className="card-body table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Service Name</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
                <th className="text-center">Remove</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, "description", e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="form-control"
                      value={item.qty}
                      onChange={(e) => updateItem(item.id, "qty", Number(e.target.value))}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="form-control"
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, "rate", Number(e.target.value))}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      value={(item.qty * item.rate).toFixed(2)}
                      readOnly
                    />
                  </td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}>
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-light-primary" onClick={addItem}>
            + Add Item
          </button>
        </div>
      </div>

      {/* Totals */}
      <div className="card mb-3">
        <div className="card-header">Totals</div>
        <div className="card-body row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label">Tax (%)</label>
            <input
              type="number"
              className="form-control"
              value={tax}
              onChange={(e) => setTax(Number(e.target.value))}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label">Discount</label>
            <input
              type="number"
              className="form-control"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
            />
          </div>
          <div className="col-12 col-md-4 text-end">
            <p><strong>Subtotal:</strong> {subtotal.toFixed(2)}</p>
            <p><strong>Grand Total:</strong> {grandTotal.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="d-flex flex-column flex-md-row justify-content-end gap-2">
        <button className="btn btn-outline-secondary" onClick={handlePrint}>Print</button>
        {/* <button className="btn btn-primary" onClick={handleDownloadPDF}>Download PDF</button> */}
        <button className="btn btn-success" onClick={handleSaveInvoice}>Save Invoice</button>
      </div>
    </div>
  );
};

export default CreateInvoice;
