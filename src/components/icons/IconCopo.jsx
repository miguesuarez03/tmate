/**
 * IconCopo — glifo de línea (no ilustrado): copo de nieve. Hereda el color
 * del texto (currentColor); lo usa el mes más frío del bloque de clima.
 * @param {number} size - tamaño en px (ancho y alto). Default 20.
 * @param {string} className
 */
export default function IconCopo({ size = 20, className = "", ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={rest["aria-label"] ? undefined : true}
      {...rest}
    >
      <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7" />
      <path d="m9 3.5 3 2 3-2M9 20.5l3-2 3 2M3.6 10.9l3.2-1.6-.2-3.6M17.4 18.3l-.2-3.6 3.2-1.6M3.6 13.1l3.2 1.6-.2 3.6M17.4 5.7l-.2 3.6 3.2 1.6" />
    </svg>
  );
}
