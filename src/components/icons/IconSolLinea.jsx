/**
 * IconSolLinea — glifo de línea (no ilustrado, a diferencia de IconSol): sol.
 * Hereda el color del texto (currentColor); lo usa el mes más cálido del bloque de clima.
 * @param {number} size - tamaño en px (ancho y alto). Default 20.
 * @param {string} className
 */
export default function IconSolLinea({ size = 20, className = "", ...rest }) {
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
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}
