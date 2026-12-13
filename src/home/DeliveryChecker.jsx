import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { delivery } from './content';
import styles from './home.module.css';

export default function DeliveryChecker() {
  const [pincode, setPincode] = useState('');
  const [result, setResult] = useState('');
  const messages = {
    invalid: 'Enter a valid six-digit Indian pincode.',
    pending: 'Delivery coverage is awaiting confirmation.',
    available: `Delivery is available in ${pincode.trim()}.`,
    unlisted: `${pincode.trim()} is not currently listed for delivery.`,
  };

  function check(event) {
    event.preventDefault();
    const value = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(value)) setResult('invalid');
    else if (!delivery.confirmed) setResult('pending');
    else setResult(delivery.pincodes.includes(value) ? 'available' : 'unlisted');
  }

  return (
    <form className={styles.checker} onSubmit={check} noValidate>
      <label htmlFor="delivery-pincode"><MapPin size={19} aria-hidden="true" /> Check delivery availability</label>
      <div className={styles.pincodeField}>
        <input id="delivery-pincode" name="postal-code" autoComplete="postal-code" inputMode="numeric" required
          aria-invalid={result === 'invalid'} aria-describedby="delivery-result" placeholder="Enter your six-digit pincode"
          value={pincode} onChange={(event) => { setPincode(event.target.value); setResult(''); }} />
        <button type="submit" className={styles.checkButton} aria-label="Check pincode"><ArrowRight size={21} aria-hidden="true" /></button>
      </div>
      <p id="delivery-result" role="status" className={styles.deliveryResult} data-invalid={result === 'invalid'}>
        {messages[result] ?? (delivery.confirmed ? 'For Hyderabad delivery.' : messages.pending)}
      </p>
    </form>
  );
}
