export default function HeroTitle({ as: Tag, id, hidden = false }) {
  return (
    <Tag className={`abertura__titulo ${hidden ? 'invisible' : ''}`} id={id}>
      <span className="abertura__palavra abertura__palavra--interface">Interface</span>{' '}
      <span>&amp;</span>{' '}
      <span className="abertura__palavra abertura__palavra--experiencia">
        Experiência
      </span>
    </Tag>
  );
}
