When Google Shopping and ChatGPT Shopping agents filter Shopify catalogs for **"30-day free returns delivering this week"**, they ignore your footer "Returns & Shipping" page and inspect rendered `application/ld+json` blocks directly on product URLs.

Across **52 live DTC storefronts** we benchmarked (`45` on Shopify):
- **83%** omitted `MerchantReturnPolicy` in HTML JSON-LD
- **88%** omitted `OfferShippingDetails` handling & transit SLAs
- Several otherwise clean stores also shipped stale theme templates outputting `schema.org/InStock` when `/products.json` variants were sold out.

### The Production Shopify Liquid JSON-LD Snippet

Add or merge the following JSON-LD block inside `snippets/cartspec-agentic-policy.liquid` (or verify against your theme's existing `Product` schema so duplicate conflicting `Product` blocks aren't emitted):

```liquid
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": {{ product.title | json }},
  "sku": {{ product.selected_or_first_available_variant.sku | json }},
  {% if product.selected_or_first_available_variant.barcode != blank %}
  "gtin": {{ product.selected_or_first_available_variant.barcode | json }},
  {% endif %}
  "offers": {
    "@type": "Offer",
    "url": {{ shop.url | append: product.url | json }},
    "priceCurrency": {{ cart.currency.iso_code | json }},
    "price": {{ product.selected_or_first_available_variant.price | divided_by: 100.0 | json }},
    "availability": "https://schema.org/{% if product.available %}InStock{% else %}OutOfStock{% endif %}",
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "US",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 30,
      "returnMethod": "https://schema.org/ReturnByMail",
      "returnFees": "https://schema.org/FreeReturn"
    },
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": {
        "@type": "MonetaryAmount",
        "value": "0.00",
        "currency": {{ cart.currency.iso_code | json }}
      },
      "shippingDestination": {
        "@type": "DefinedRegion",
        "addressCountry": "US"
      },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
        "transitTime": { "@type": "QuantitativeValue", "minValue": 2, "maxValue": 5, "unitCode": "DAY" }
      }
    }
  }
}
</script>
```

### Three Quick Checks After Saving

1. **Test a live product URL** (not only the homepage), because return and shipping `Offer` nodes live on `/products/...`.
2. **Verify variant availability parity** — confirm a sold-out SKU emits `OutOfStock` rather than staying cached as `InStock`.
3. **Add a CI regression guard** so future theme edits never wipe `MerchantReturnPolicy`, `OfferShippingDetails`, or `OAI-SearchBot` `robots.txt` rules:

```bash
npx cartspec audit yourstore.com
```

Live deterministic storefront auditor, 52-brand benchmark, and full Liquid guide: **[cartspec.vespori.com/guides/shopify-merchant-return-policy-shipping-json-ld-liquid](https://cartspec.vespori.com/guides/shopify-merchant-return-policy-shipping-json-ld-liquid)**.
