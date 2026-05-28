import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

// ------------------------------------------------------------
// Order-confirmation modal opened from the Cart page.
// On submit we show an alert summarising the order and clear
// the local form fields as well as empty the cart.
// ------------------------------------------------------------
export default function CheckoutModal({ show, onHide, items, onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  // Form submit handler – fires when the user clicks "Place order".
  const handleSubmit = (e) => {
    e.preventDefault();

    // Build a multi-line summary of the cats in the cart.
    const list = items.map(c => `• ${c.name} (${c.origin})`).join('\n');

    // Order confirmation popup
    alert(
      `Thank you for your order, ${name}!\n\n` +
      `An order confirmation will be sent to ${email}.\n\n` +
      `Delivery address:\n${address}\n\n` +
      `Cats ordered (${items.length}):\n${list}`
    );

    // Reset local fields so a returning user sees an empty form.
    setName('');
    setEmail('');
    setAddress('');

    // Let the parent close the modal and empty the cart.
    onSubmit();
  };

  return (
    // Modal component. Only rendered when "show" is true, and "onHide" is called when the user clicks outside the modal or the "Cancel" button.
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Order</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
         {/*  Name. */}
          <Form.Group className="mb-3" controlId="order-name">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </Form.Group>
          {/* Email. */}
          <Form.Group className="mb-3" controlId="order-email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </Form.Group>
          {/* Address. */}
          <Form.Group className="mb-3" controlId="order-address">
            <Form.Label>Delivery address</Form.Label>
            <Form.Control
              type="text"
              placeholder="Street address, postal code and city"
              value={address}
              onChange={e => setAddress(e.target.value)}
              required
            />
          </Form.Group>
        </Modal.Body>
        {/* Buttons. */}
        <Modal.Footer>
          <Button variant="secondary" className="is-danger" onClick={onHide}>Cancel</Button>
          <button type="submit" className="btn btn-primary">Place order</button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
