# Calo UI kit — brand is first-party, components are still a vendored snapshot

## Brand (first-party)

`src/calo-brand.tsx`, `src/calo-brand-vectors.ts` and `src/calo-brand.css` are Calo's own.
They replace the previously vendored Keak brand module, whose wordmark and mark were
third-party trademark assets and are not licensed for redistribution under the Calo brand.

The master artwork lives in the design system:
`mw-design/packages/assets/brand/source/calo-master.svg` and
`mw-design/packages/assets/brand/source/calo-wordmark-master.svg`.

## Components (vendored snapshot)

The component set below `src/` is still the vendored `@keak/cheaper-inference-ui-kit`
snapshot. It is consumed as source; there is no build.

- repo: https://github.com/keak-ai/cheaper-inference-ui-kit
- commit: 8c0888d09639638a6ac2bce1abbc6d865dcbf079
- version: 0.49.1
- upstream-date: 2026-12-05
- synced: 2026-12-05
- license-authorization: Diego Souza (Keak, dono do repositório), 2026-10-19, por escrito na sessão de planejamento: "a licença está ok e da nossa empresa e livre para esse uso" — kit da própria empresa, autorizado para redistribuição neste repositório MIT.

That authorization covers redistribution **in this MIT repository**. It is not a grant for
commercial redistribution of the component set under a different brand, and it grants no
trademark rights. Replacing the component set with Calo's own is the planned end state;
until then the `license` field stays `UNLICENSED` rather than claiming MIT.

The sync prepares `src/` of the commit above for direct consumption. It removes the `.js`
suffix from relative imports (`./button.js` → `./button`) and omits the Switzer faces.
The public snapshot's tokens point to Inter.
