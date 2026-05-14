---
id: proceso-autenticacion
title: Proceso de Autenticación
sidebar_label: Proceso de Autenticación
---

Para consumir los servicios, cada partner recibe credenciales de ejemplo para sandbox y producción.

## Esquema base

Se usa API Key por header:

```http
x-api-key: mk_sandbox_demo_12345
content-type: application/json
x-country: CO
```

## Recomendaciones

- Separar credenciales por ambiente.
- Rotar llaves periódicamente.
- Registrar un identificador de correlación por solicitud.
