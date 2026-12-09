export function ProductImage({ src, name, eager = false }: { src?: string; name: string; eager?: boolean }) {
  return src ? (
    <img src={src} alt={name} loading={eager ? 'eager' : 'lazy'} width="800" height="800" />
  ) : (
    <span className="text-[0.9rem] text-muted">Fotografía pendiente</span>
  )
}
