---
id: estandares-integracion
title: Estándares de Integración
sidebar_label: Estándares de Integración
---

## Reglas base

- Versionado por ruta, por ejemplo `/v1`.
- Respuestas en JSON.
- Trazabilidad por `x-correlation-id`.
- Reintentos controlados ante errores transitorios.

## Límite de consumo de ejemplo

- Sandbox: 100 requests por minuto.
- Producción: definido según el partner.
