import Photo from '../../components/Photo.jsx';
import StitchedHeading from '../../components/StitchedHeading.jsx';
import { photos } from '../../data/photos.js';
import Field from './Field.jsx';
import { isDemo } from './sendContact.js';
import useContactForm from './useContactForm.js';
import './contact.css';

const subjects = ['Site', 'Sistema', 'Aplicativo', 'Ainda não sei'];

const statusMessages = {
  sent: isDemo
    ? 'Tudo certo com o formulário. Este site é um projeto de estudo, então a mensagem não foi enviada para ninguém.'
    : 'Mensagem enviada. A resposta chega no seu e-mail.',
  failed: 'A mensagem não saiu. Confira sua conexão e envie de novo.',
};

export default function Contact() {
  const { values, errors, status, handleChange, handleSubmit } = useContactForm();
  const isSending = status === 'sending';

  return (
    <section className="contato" id="contato" aria-labelledby="titulo-contato">
      <div className="contato__foto">
        <Photo photo={photos.spools} width={900} height={1100} />
      </div>
      <div className="contato__conteudo">
        <StitchedHeading id="titulo-contato">
          Qual tela está dando trabalho?
        </StitchedHeading>
        <form className="contato__formulario" onSubmit={handleSubmit} noValidate>
          <Field
            name="name"
            label="Seu nome"
            autoComplete="name"
            value={values.name}
            error={errors.name}
            onChange={handleChange}
          />
          <Field
            name="email"
            label="Seu e-mail"
            type="email"
            autoComplete="email"
            value={values.email}
            error={errors.email}
            onChange={handleChange}
          />
          <Field
            as="select"
            name="subject"
            label="É um site, sistema ou aplicativo?"
            value={values.subject}
            error={errors.subject}
            onChange={handleChange}
          >
            <option value="">Escolha</option>
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </Field>
          <Field
            as="textarea"
            name="message"
            label="Onde as pessoas travam?"
            rows="4"
            value={values.message}
            error={errors.message}
            onChange={handleChange}
          />
          <button className="btn btn-linha" type="submit" disabled={isSending}>
            {isSending ? 'Enviando' : 'Enviar mensagem'}
          </button>
          <p className="contato__aviso" role="status">
            {statusMessages[status]}
          </p>
        </form>
      </div>
    </section>
  );
}
