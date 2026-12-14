# Third-Party Licenses

RateX itself is released under the [MIT License](LICENSE). It depends on the open-source software and public services below.

| Component | Used for | License | Copyright |
|-----------|----------|---------|-----------|
| [React](https://github.com/facebook/react) / React DOM | UI | MIT | Meta Platforms, Inc. and affiliates |
| [Recharts](https://github.com/recharts/recharts) | Charts | MIT | Recharts Group |
| [Vite](https://github.com/vitejs/vite) | Build tool | MIT | Yuxi (Evan) You and Vite contributors |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | React support for Vite | MIT | Evan You, Alec Larson |
| [Frankfurter](https://github.com/lineofflight/frankfurter) | Exchange-rate API (`api.frankfurter.dev`) | MIT (software) | Frankfurter contributors |
| [FlagCDN](https://flagcdn.com) | Country flag images | Free public service — see site terms | FlagCDN |

## Transitive dependencies

React and Recharts pull in further packages (for example `d3-*`, `lodash`, `clsx`, `decimal.js-light`, `react-smooth`). These are distributed under permissive licenses (MIT, ISC, BSD-3-Clause). To generate the full, exact list for your installed versions run:

```bash
npx license-checker --production --summary
```

## Data

Exchange-rate values are published by the Frankfurter API from central-bank and market reference sources. Check <https://frankfurter.dev> for the provider list and terms before using the data commercially.

## Fonts & icons

RateX bundles **no** web fonts (it uses the visitor's system font stack) and all icons/logos are original inline SVG released under the project's MIT License.

## MIT License text (applies to the MIT-licensed components above)

Permission is hereby granted, free of charge, to any person obtaining a copy of the software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to inclusion of the respective copyright notice and this permission notice in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
