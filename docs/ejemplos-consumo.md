---
id: ejemplos-consumo
title: Ejemplos de consumo
sidebar_label: Ejemplos de consumo
---

## Ejemplo cURL

```bash
curl -X POST "https://sandbox-api.monokera.example/v1/quotes" \
  -H "x-api-key: mk_sandbox_demo_12345" \
  -H "content-type: application/json" \
  -d '{"productCode":"AUTO_BASIC","country":"CO"}'
```

## Ejemplo Ruby

```ruby
require 'net/http'
require 'json'

uri = URI('https://sandbox-api.monokera.example/v1/quotes')
req = Net::HTTP::Post.new(uri)
req['x-api-key'] = 'mk_sandbox_demo_12345'
req['content-type'] = 'application/json'
req.body = { productCode: 'AUTO_BASIC', country: 'CO' }.to_json
```
