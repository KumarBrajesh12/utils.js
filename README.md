# quick-tools.js

## Overview

`quick-tools.js` is a lightweight npm package designed to simplify the process of obtaining utility functions commonly used in development, helping to speed up the workflow by reducing the amount of code that needs to be written. This package contains numerous functions that accelerate development, including most functions provided by libraries like `Lodash` and `date-fns`, as well as additional useful functions such as formatting utilities, a `copy to clipboard` function, and currency symbols derived from ISO currency codes. With this package, developers can easily retrieve the currency symbol associated with a specific ISO currency code and format currency based on the provided ISO code, making it convenient for currency formatting in applications by converting it to the local format.

#### If you are using this library, there's no need to install dozens of others.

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

import { getCurrencyWithSymbol, copyToClipboardById } from "quick-tools.js";
// Our most popular functions are:
copyToClipboardById('idOfTag');
copyTextToClipboard('Text copied to clipboard');
scrollToElementById('elementId');
getCurrencyWithSymbol('EUR', 1234.5678, 2);
generateRandomString(5);
debounce(function, delayInMs);
throttle(function, limitInMs)
isEmptyObject(obj);
capitalizeFirstLetter('string');
getQueryParams('url');
isElementInViewport('elementId');
getRandomNumber(minValue, maxValue);
isValidEmail('email');
generateUUID();
deepMerge(target, source);
isValidURL('url');
slugify('text');
toCamelCase('string');
isEmpty(arrOrObj);
getRandomColor();
isNumeric(value);
deepClone(obj);
shallowClone(obj);
getBrowserName();
base64EncodeUTF8('string');
base64DecodeUTF8('string');
uniqueArray(array);
chunkArray(arr,sizesOfArray);
getObjectKeys(obj);
sleep(timeInMs);
// hundreds of more function related to dates

```

## License

This package is licensed under the ISC License. Feel free to use it in your projects and contribute to its development on [GitHub](github.com/KumarBrajesh12/utils.js).

## Support and Contributions

If you encounter any issues or have suggestions for improvements, please [open an issue](https://github.com/KumarBrajesh12/utils.js#readme) on GitHub. Pull requests are also welcome!

## About the Author

This npm package is maintained by `Brajesh kumar chaurasiya`. Connect with me on [GitHub](https://github.com/KumarBrajesh12) or [linkedin](https://www.linkedin.com/in/brajesh-kumar-chaurasiya-483b08204/)  for more projects and collaborations.
