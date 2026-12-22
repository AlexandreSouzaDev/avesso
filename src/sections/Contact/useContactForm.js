import { useState } from 'react';
import { sendContact } from './sendContact.js';
import validateContact from './validateContact.js';

const emptyContact = { name: '', email: '', subject: '', message: '' };

export default function useContactForm() {
  const [values, setValues] = useState(emptyContact);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function handleChange({ target }) {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const foundErrors = validateContact(values);
    const [firstInvalid] = Object.keys(foundErrors);
    setErrors(foundErrors);

    if (firstInvalid) {
      setStatus('idle');
      form.elements[firstInvalid].focus();
      return;
    }

    setStatus('sending');
    try {
      await sendContact(values);
      setValues(emptyContact);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  return { values, errors, status, handleChange, handleSubmit };
}
