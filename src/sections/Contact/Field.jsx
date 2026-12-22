/** Rótulo, campo e mensagem de erro ligados entre si. */
export default function Field({ as: Control = 'input', name, label, error, ...props }) {
  const errorId = `erro-${name}`;
  const baseClass = Control === 'select' ? 'form-select' : 'form-control';

  return (
    <div>
      <label className="form-label" htmlFor={name}>
        {label}
      </label>
      <Control
        id={name}
        name={name}
        className={`${baseClass} ${error ? 'is-invalid' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required
        {...props}
      />
      {error && (
        <p className="contato__erro" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
