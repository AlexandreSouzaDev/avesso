const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

/** Devolve um objeto só com os campos que têm problema. */
export default function validateContact({ name, email, subject, message }) {
  const errors = {};

  if (!name.trim()) errors.name = 'Escreva seu nome.';
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Confira o e-mail. Ele precisa ser como nome@exemplo.com.';
  }
  if (!subject) errors.subject = 'Escolha uma opção.';
  if (message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = 'Conte um pouco mais, em pelo menos 10 letras.';
  }

  return errors;
}
