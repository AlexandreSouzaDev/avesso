/** Foto do projeto. Largura e altura reservam o espaço antes de a imagem carregar. */
export default function Photo({ photo, width, height, eager = false, className, alt }) {
  return (
    <img
      className={className}
      src={photo.src}
      width={width}
      height={height}
      alt={alt ?? photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
