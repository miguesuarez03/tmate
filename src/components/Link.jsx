import { forwardRef } from "react";
import { Link as RouterLink } from "react-router";

/**
 * Link de toda la web. React Router 7 añade `data-discover="true"` a cada
 * enlace, que solo usa su modo framework: con discover="none" el HTML sale
 * limpio. Importa siempre este, no el de "react-router".
 */
const Link = forwardRef(function Link(props, ref) {
  return <RouterLink discover="none" {...props} ref={ref} />;
});

export default Link;
