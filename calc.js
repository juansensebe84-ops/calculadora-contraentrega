// Cálculo de rentabilidad contraentrega sobre 100 pedidos generados.
// Sirve igual en el navegador y en Node (pruebas).
function calcular(e) {
  const N = 100;
  const c = e.confirmacion / 100;   // pedidos que se despachan
  const d = e.entrega / 100;        // despachados que se entregan
  const f = e.comision / 100;       // comisión de recaudo sobre lo cobrado
  const despachados = N * c;
  const entregados = despachados * d;
  const devueltos = despachados - entregados;
  const ingresos = entregados * e.precio;
  const costos = {
    producto: entregados * e.costo,            // lo devuelto vuelve al inventario
    envio: despachados * e.flete,
    devolucion: devueltos * e.fleteDevolucion,
    recaudo: ingresos * f,
    confirmacion: N * e.costoConfirmacion,
    publicidad: N * e.cpa
  };
  const total = Object.values(costos).reduce((a, b) => a + b, 0);
  const utilidad = ingresos - total;
  const sinAds = total - costos.publicidad;
  const cpaMaximo = (ingresos - sinAds) / N;

  // Entrega mínima para no perder (utilidad = 0 despejando d).
  const aporte = c * (e.precio * (1 - f) - e.costo + e.fleteDevolucion);
  const fijo = c * (e.flete + e.fleteDevolucion) + e.cpa + e.costoConfirmacion;
  const entregaMinima = aporte > 0 && fijo / aporte <= 1 ? (fijo / aporte) * 100 : null;

  // Precio necesario para un margen objetivo sobre lo cobrado.
  const k = c * d * e.costo + c * e.flete + c * (1 - d) * e.fleteDevolucion + e.cpa + e.costoConfirmacion;
  const den = c * d * (1 - f - e.margenObjetivo / 100);
  const precioSugerido = den > 0 ? k / den : null;

  return {
    despachados, entregados, devueltos, ingresos, costos, total, utilidad, cpaMaximo,
    entregaMinima, precioSugerido,
    margen: ingresos > 0 ? (utilidad / ingresos) * 100 : null,
    utilidadPorEntregado: entregados > 0 ? utilidad / entregados : null
  };
}
if (typeof module !== "undefined") module.exports = { calcular };
