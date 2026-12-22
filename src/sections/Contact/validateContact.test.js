import { describe, expect, it } from 'vitest';
import validateContact from './validateContact.js';

const validContact = {
  name: 'Marina',
  email: 'marina@exemplo.com',
  subject: 'Site',
  message: 'A tela de cadastro confunde todo mundo.',
};

describe('validateContact', () => {
  it('aceita um contato completo', () => {
    expect(validateContact(validContact)).toEqual({});
  });

  it('aponta todos os campos vazios', () => {
    const errors = validateContact({ name: ' ', email: '', subject: '', message: '' });
    expect(Object.keys(errors)).toEqual(['name', 'email', 'subject', 'message']);
  });

  it.each(['marina', 'marina@', 'marina@exemplo', 'ma rina@exemplo.com'])(
    'recusa o e-mail "%s"',
    (email) => {
      expect(validateContact({ ...validContact, email })).toHaveProperty('email');
    },
  );
});
