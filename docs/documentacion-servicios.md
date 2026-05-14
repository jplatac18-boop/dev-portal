---
id: documentacion-servicios
title: Documentación por servicio/API
sidebar_label: Documentación por servicio/API
---

A continuación se muestra un ejemplo de endpoint de cotización.

## Crear cotización

```http
POST /v1/quotes
Host: sandbox-api.monokera.example
x-api-key: mk_sandbox_demo_12345
content-type: application/json

{
  "documentType": "CC",
  "documentNumber": "12345678",
  "productCode": "AUTO_BASIC",
  "country": "CO"
}
```

## Respuesta esperada

```json
{
  "quoteId": "qt_001",
  "status": "generated",
  "premium": 125000,
  "currency": "COP"
}
```
