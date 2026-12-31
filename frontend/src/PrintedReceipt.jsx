import { useRef } from "react";

import Bill from "./Bill.jsx";
import { rupees } from "./priceText.js";
import { useHasBeenSeen } from "./useHasBeenSeen.js";

/** What people paid, or my own guess when nobody reported a price. */
function billContent({ price_lkr, price_reports }) {
  if (price_reports) {
    return {
      title: "Price per person",
      lines: price_reports.ranges.map(({ from, to, share }) => ({
        item: `${rupees(from)}–${to.toLocaleString("en-US")}`,
        share,
      })),
      note: `Reported by ${price_reports.people} people on Google`,
    };
  }
  return {
    title: "Around how much?",
    lines: [
      { item: "1 person", price: rupees(price_lkr) },
      { item: "2 people", price: rupees(price_lkr * 2) },
    ],
  };
}

/** The price, coming out of a small printer when you scroll to it. */
export default function PrintedReceipt({ cafe }) {
  const { title, lines, note } = billContent(cafe);
  const printerRef = useRef(null);
  const isPrinting = useHasBeenSeen(printerRef);
  return (
    <div ref={printerRef} className="printer" data-printing={isPrinting}>
      <div className="printer-body" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="printer-paper">
        <Bill title={title} lines={lines}>
          {note && <p>{note}</p>}
          {/* Only looks like a barcode. It can't be scanned. */}
          <div className="barcode" aria-hidden="true" />
        </Bill>
      </div>
    </div>
  );
}
