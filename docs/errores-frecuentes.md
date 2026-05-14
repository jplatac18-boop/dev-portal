---
id: errores-frecuentes
title: Errores comunes
sidebar_label: Errores comunes
---

| Código | Descripción      | Acción sugerida                           |
| ------ | ---------------- | ----------------------------------------- |
| 401    | No autorizado    | Validar `x-api-key` y headers requeridos. |
| 403    | Sin permisos     | Verificar habilitación del partner.       |
| 422    | Payload inválido | Revisar campos obligatorios y formato.    |
| 429    | Rate limit       | Aplicar reintentos con backoff.           |
