/**
 * Punto de entrada de las pruebas para Karma.
 * esbuild empaqueta este archivo junto con todo lo que importa.
 * Al crear una prueba nueva, agrégala a esta lista.
 */
import './setup';

// Se importa App para que TODOS los archivos de src/ entren al reporte de cobertura,
// incluso los que aún no tienen pruebas (así el porcentaje es honesto).
import '../App';

import './session.spec';
import './ProtectedRoute.spec';
import './CustomNavbar.spec';
