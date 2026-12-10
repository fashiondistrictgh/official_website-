import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/LegalPage";
import { Reveal } from "../components/motion";

export const metadata: Metadata = {
  title: "Return & Cancellation Policy",
  description:
    "How returns, refunds, store credit and cancellations work on The Fashion District. All returns must be initiated within 48 hours of delivery.",
  alternates: { canonical: "/return-policy" },
};

const tiers = [
  {
    name: "Full Refund Return",
    text: "Return the item within 48 hours of delivery. Once its condition is confirmed, you are fully refunded.",
  },
  {
    name: "Store-credit Refund",
    text: "Return the item within 48 hours of delivery for store credit equal to the original purchase, to use on items from the same seller.",
  },
  {
    name: "One-Time Sale",
    text: "The sale is final. The item cannot be returned or refunded.",
  },
];

const sections: LegalSection[] = [
  {
    id: "return-policy",
    title: "FD Return Policy",
    body: (
      <>
        <p>
          Fashion District is an online marketplace for fashion and has a 3-tier Return
          Policy depending on seller&rsquo;s choice. All returns must be initiated within
          48 hours of delivery.
        </p>
        <p>
          First tier is Full Refund Return, whereby we accept Units returned by the
          customer and fully refund you for the purchase. The second option is the
          Store-credit Refund, whereby we accept the Units returned by the customer and
          provide you with store credit equal to the value of the original purchase for
          use towards the purchase of any of the items listed by the original seller on
          the Fashion District platform. The third option is the One-Time Sale policy,
          whereby the sale of a Unit is final with no option to return the Unit or
          collect a refund. Customers will be reminded of the return policy governing
          items at checkout
        </p>
      </>
    ),
  },
  {
    id: "full-refund",
    title: "Full Refund Return",
    body: (
      <p>
        Under the Full Refund Return Policy, customers are given a 48 hour window to
        return the Unit. At the end of the Return Window, the sale is final and returns
        are not accepted. Where a Return is initiated within the Return Window, a Fashion
        District agent will pick up the Unit from the customer and return it to Fashion
        District. Upon confirmation of the acceptable condition of the Unit, the customer
        will be refunded. Where the condition of the Unit is deemed unacceptable, there
        will be no refund, and the Unit will be returned to the customer or disposed of.
      </p>
    ),
  },
  {
    id: "store-credit",
    title: "Store-credit Refund",
    body: (
      <p>
        Under the Store-credit Refund Policy, customers are given a 48 hour window to
        return the Unit. At the end of the Return Window, the sale is final and returns
        are not accepted. Where a Return is initiated within the Return Window, a Fashion
        District agent will pick up the Unit from the customer and return it to Fashion
        District. Upon confirmation of the acceptable condition of the Unit, the customer
        will be afforded store credit equal to the value of the original purchase that
        can be used towards the purchase of any of the items listed by the original
        seller on the Fashion District platform. Where the condition of the Unit is
        deemed unacceptable, there will be no store credit, and the Unit will be
        returned to the customer or disposed of.
      </p>
    ),
  },
  {
    id: "cancellation-policy",
    title: "Cancellation Policy",
    body: (
      <p>
        Fashion District does not allow customers to cancel or edit orders once they are
        placed. Customers will always be informed about the return policy governing their
        purchase at checkout. If a customer no longer wants an order, return must be
        initiated within 48hrs of delivery.
      </p>
    ),
  },
];

export default function ReturnPolicyPage() {
  return (
    <LegalPage
      title={[
        "Return &",
        <em key="c" className="italic text-gold-deep">
          Cancellation Policy
        </em>,
      ]}
      intro={
        <p>
          Each seller on The Fashion District chooses one of three return options for
          their items. You will see which one applies to your purchase at checkout.
        </p>
      }
      summary={
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow text-stone">At a glance</p>
            <p className="mt-4 font-display text-[4.5rem] leading-none">48h</p>
            <p className="mt-3 max-w-[16rem] text-[14px] leading-relaxed text-stone">
              to start a return, counted from delivery. Orders cannot be cancelled or
              edited once placed.
            </p>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:col-span-9">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08} className="bg-paper p-7 lg:p-8">
                <p className="eyebrow text-gold-deep">Option 0{i + 1}</p>
                <h2 className="mt-4 font-display text-[1.7rem] leading-tight">{t.name}</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-stone">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      }
      sections={sections}
    />
  );
}
