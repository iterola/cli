/* Copyright 2025 Iterola LLC */

// How the page the browser lands on after `iterola login` names this
// product. `colorPrimary` is `@iterola/shared/colorPrimary`, copied
// because a published CLI cannot depend on that private package;
// shell/__tests__/cliCallbackBrandFleet.test.js keeps the two in step.
export default { productName: 'Iterola', colorPrimary: '#7371FC' }
