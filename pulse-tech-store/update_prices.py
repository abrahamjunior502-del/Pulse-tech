"""Regenerate js/products.js from prices.csv.
Edit prices.csv in Excel (change price_usd, or put a photo path in the image column,
e.g. images/PT-PH-001.jpg), save as CSV, then run:  python update_prices.py
"""
import csv, json, os
here = os.path.dirname(os.path.abspath(__file__))
out = []
with open(os.path.join(here, "prices.csv"), newline="", encoding="utf-8-sig") as f:
    for r in csv.DictReader(f):
        if not r["sku"].strip():
            continue
        out.append({"sku": r["sku"].strip(), "name": r["name"], "desc": r["description"],
                    "cat": r["category"], "sub": r["subcategory"], "brand": r["brand"],
                    "price": round(float(r["price_usd"]), 2), "image": r["image"]})
with open(os.path.join(here, "js", "products.js"), "w", encoding="utf-8") as f:
    f.write("// Generated from prices.csv by update_prices.py\nwindow.PRODUCTS = " + json.dumps(out, indent=1, ensure_ascii=False) + ";\n")
print(len(out), "products written to js/products.js")
