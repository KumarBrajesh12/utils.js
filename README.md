# quick-tools.js

## Overview

`quick-tools.js` is a lightweight npm package designed to simplify the process of obtaining all the utility functions that are generally used in developement to make the developement fast not write too much code. this package contain a lot of functions that make proccess faster for the development and contain most of the function provided by libraries like lodash, date-fns, and more interesting fuctions like formatting related and also have copy to clipboard function, currency symbols from ISO currency codes. With this package, developers can easily retrieve the currency symbol associated with a specific ISO currency code, and also for the currency formate according to their iso making it convenient for currency formatting in applications.
it will convert the formate to the local formate according to the provided ISO.

## Installation

You can install `quick-tools.js` via npm:

```
npm install quick-tools.js
```
OR

```
yarn add quick-tools.js
```

## Usage

To use `quick-tools.js`, simply import the `getCurrencySymbol` function and pass an ISO currency code as a parameter. Optionally, you can also provide an amount and precision to format the currency amount.

### Example for this package

```javascript

import { calculateAge, getCurrencyWithSymbol } from "quick-tools.js";
// or
// import {getCurrencySymbol} from 'br-currency-iso-to-symbol';

// Get currency symbol for USD
const usdSymbol = getCurrencySymbol('USD');
console.log(usdSymbol); // Output: "$"

// Format amount with currency symbol and precision
const formattedAmount = getCurrencySymbol('EUR', 1234.5678, 2);
console.log(formattedAmount); // Output:{ symbol: '€', formattedValue: '1.234,57', precision: 2 }
```


## License

This package is licensed under the ISC License. Feel free to use it in your projects and contribute to its development on [GitHub](github.com/KumarBrajesh12/utils.js).

## Support and Contributions

If you encounter any issues or have suggestions for improvements, please [open an issue](https://github.com/KumarBrajesh12/utils.js#readme) on GitHub. Pull requests are also welcome!

## About the Author

This npm package is maintained by Brajesh kumar chaurasiya. Connect with me on [GitHub](https://github.com/KumarBrajesh12) for more projects and collaborations.