import React, { useState } from "react";

interface Section7Props {
  mode: 'entrada' | 'visualizacion';
}

const Section_7: React.FC<Section7Props> = ({ mode }) => {
  const [inputs, setInputs] = useState({
    formaJuridica: `Forma jurídica: Empresario Individual (Reg. General).
Razón social: Pilar Rius Muñoz.
Epígrafe IAE: 769.9 – Otras actividades de servicios técnicos n.c.o.p.
Coste estimado de constitución: ~1.000–1.500 € (notaría, gestoría, alta Hacienda/Seguridad Social).`,
    accionistas: `Número de socios: 1 (fundadora única).
Participación: 100%.
Aportación inicial: 3.000 €.
Involucración: Gestión directa como Administradora Única.
Retorno esperado: sostenibilidad económica a medio plazo, con reinversión inicial de beneficios.`,
    permisosLicencias: `• Alta censal en Hacienda (Modelo 036/037): obligatoria para facturar.
• Alta en el IAE: epígrafe 769.9.
• Régimen fiscal: estimación directa.
• Licencia de apertura municipal: NO requerida (actividad remota, sin local físico).
• Registro de marca (OEPM): recomendable para proteger 'Wdoit' (~150 €).
• Cumplimiento normativo digital: LSSI, RGPD, protección de datos.`,
    altaSeguridadSocial: `Régimen aplicable: Régimen General (como administradora de S.L.).
Cotización mensual estimada: 86 € (RETA bonificada).
No se aplica RETA individual porque es S.L. con control mayoritario.`,
    asesoresExternos: `| Perfil | Función | Frecuencia | Coste estimado |
|--------|--------|------------|------------------|
| Gestoría / Asesoría fiscal | Altas, impuestos, contabilidad, declaraciones | Mensual | 80–120 €/mes |
| Abogado especializado en tech y RGPD | Contratos, cumplimiento legal | Puntual / anual | 300–500 €/año |
| Consultor de subvenciones | Kit Digital, ayudas públicas | Por proyecto | 10–15% del importe gestionado |`,
    pactoSocios: `No aplica en esta fase (única socia fundadora).
Se considerará en el futuro si se incorporan nuevos socios, definiendo: derechos de salida/entrada, cláusulas de arrastre, política de dividendos y reinversión.`,
    cumplimientoRGPD: `Documentos obligatorios en web:
- Aviso legal
- Política de privacidad
- Política de cookies
Registro de actividades de tratamiento.
DPD: no obligatorio (no se tratan datos sensibles a gran escala).
Contratos de confidencialidad con freelancers.`,
    contratosClientes: `Contrato de prestación de servicios digitales, que incluye:
- Alcance del proyecto (apps, funcionalidades)
- Precio y forma de pago (suscripción mensual)
- Propiedad intelectual (la app es propiedad del cliente tras pago total)
- Soporte incluido
- Cláusula de confidencialidad
- Duración y renovación automática (con preaviso de 30 días)`,
    presupuestosFacturas: `Presupuesto estándar:
- Desglose por funcionalidades
- Precio mensual de suscripción
- Incluye: desarrollo, instalación, formación, soporte básico
Factura tipo:
- Emisión mensual vía software (Holded, Debitoor)
- Concepto: 'Suscripción mensual – App de gestión + soporte'
- IVA: 21% (excepto Canarias, Ceuta, Melilla)`,
    contratosProveedores: `Freelancers:
- Contrato mercantil por prestación de servicios
- Cláusulas de confidencialidad y propiedad intelectual
- Pago por proyecto o hora, con factura
Proveedores tecnológicos (Firebase, Google Cloud):
- Condiciones estándar del proveedor (Términos de Servicio), sin contrato adicional necesario.`
  });

  const handleChange = (field: string, value: string) => {
    setInputs({ ...inputs, [field]: value });
  };

  if (mode === "visualizacion") {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.1. Forma Jurídica</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.formaJuridica}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.2. Accionistas / Socios</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.accionistas}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.3. Permisos y Licencias</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.permisosLicencias}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.4. Alta en Seguridad Social</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.altaSeguridadSocial}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.5. Asesores Externos</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.asesoresExternos}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.6. Pacto de Socios</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.pactoSocios}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.7. Cumplimiento RGPD</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.cumplimientoRGPD}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.8. Contratos con Clientes</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.contratosClientes}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.9. Presupuestos y Facturas</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.presupuestosFacturas}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">7.10. Contratos con Proveedores</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{inputs.contratosProveedores}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded shadow-md space-y-8">
      <h2 className="text-xl font-bold text-teal-700 mb-2">Legal Plan Input</h2>
      {Object.entries(inputs).map(([key, value]) => (
        <div key={key}>
          <h3 className="text-lg font-semibold text-teal-600 mb-1">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</h3>
          <p className="text-rose-500 text-sm italic mb-2">
            {key === "formaJuridica" && "Indica la forma jurídica elegida: Empresario Individual, S.L., S.L.U., Autónomo, etc."}
            {key === "accionistas" && "¿Quiénes son los socios? ¿Qué participación tienen?"}
            {key === "permisosLicencias" && "¿Qué permisos o licencias se requieren para comenzar la actividad?"}
            {key === "altaSeguridadSocial" && "¿En qué régimen estás dada de alta?"}
            {key === "asesoresExternos" && "Lista los asesores clave y su función."}
            {key === "pactoSocios" && "¿Existe un pacto de socios? Si no, ¿se considerará en el futuro?"}
            {key === "cumplimientoRGPD" && "¿Qué medidas tienes para cumplir con la Ley de Protección de Datos?"}
            {key === "contratosClientes" && "¿Qué tipo de contrato firmas con tus clientes?"}
            {key === "presupuestosFacturas" && "¿Cómo es tu proceso de facturación y presupuestación?"}
            {key === "contratosProveedores" && "¿Qué tipo de acuerdos tienes con tus proveedores?"}
          </p>
          <textarea
            className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={value}
            onChange={(e) => handleChange(key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
};

export default Section_7;