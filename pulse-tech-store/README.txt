PULSE TECH STORE (static website)

OPEN IT: double-click index.html. No server or install needed.

FILES
  index.html          the store page
  css/style.css       design
  js/config.js        EDIT: your WhatsApp number and Formspree form URL
  js/products.js      product data (generated, do not edit by hand)
  prices.csv          EDIT THIS to change prices, names, descriptions
  update_prices.py    run after editing prices.csv to rebuild js/products.js
  images/             one picture per product, named by SKU

UPDATE PRICES LATER
  1. Open prices.csv in Excel, change the price_usd column, save as CSV.
  2. Run:  python update_prices.py
  3. Refresh index.html. (Or send me the new prices and I will update it.)

IMAGES
  The pictures in images/ are drawn product illustrations, NOT photographs. I could not
  download real product photos here. To use real photos: save each photo as images/SKU.jpg
  (for example images/PT-PH-001.jpg), change the image column in prices.csv to that path,
  and run update_prices.py.

FORMSPREE AND WHATSAPP
  Set both in js/config.js. The form buttons need an internet connection and a real
  Formspree URL. The WhatsApp buttons work as soon as the number is set.

51 products. Prices are the suggested retail prices from the catalogue workbook
(estimates built from published supplier prices plus estimated freight and duty).
Supplier names and cost prices are NOT included in this store.
