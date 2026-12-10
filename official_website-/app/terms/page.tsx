import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms and conditions for using the Fashion District app and platform, operated by SunVision Ltd.",
  alternates: { canonical: "/terms" },
};

const Email = () => (
  <a href="mailto:info@fashiondistrictgh.com">info@fashiondistrictgh.com</a>
);
const Platform = () => (
  <a href="https://www.fashiondistrictgh.com">www.fashiondistrictgh.com</a>
);

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement",
    body: (
      <>
        <p>
          <strong>SunVision Ltd (&ldquo;SunVision&rdquo;, &ldquo;We&rdquo;, or &ldquo;the Company&rdquo;)</strong>{" "}
          is a company incorporated under the laws of the Republic of Ghana. SunVision
          operates the <strong>Fashion District</strong> application (the &ldquo;App&rdquo;)
          and the platform located at <Platform /> (the &ldquo;Platform&rdquo;). Fashion
          District is the name of the app and platform operated by SunVision; it is not a
          separate legal entity. This Agreement governs your use of the App and Platform,
          your purchase of any products from SunVision through Fashion District (the
          &ldquo;Products&rdquo;), and your receipt of any services from SunVision through
          Fashion District (the &ldquo;Services&rdquo;).
        </p>
        <p>
          The App, Platform, Products, and Services are offered by SunVision subject to
          your acceptance of these Terms of Service (&ldquo;Terms&rdquo; or
          &ldquo;Agreement&rdquo;). These Terms constitute a legally binding agreement
          between you and <strong>SunVision Ltd</strong>, and you should read them
          carefully. By agreeing to these Terms, you also agree to SunVision&rsquo;s Privacy
          Policy, Promo Terms and Conditions, and all other SunVision policies found at{" "}
          <Platform />, each of which is expressly incorporated by reference herein
        </p>
        <div className="my-10 border-l-2 border-gold bg-ivory px-6 py-6 sm:px-8">
          <p className="!mb-0 !text-[14px] !leading-[1.8]">
            <strong>
              IMPORTANT NOTICE: THESE TERMS CONTAIN A MANDATORY ARBITRATION AGREEMENT,
              REQUIRING ANY DISPUTE BETWEEN YOU AND FASHION DISTRICT TO BE EXCLUSIVELY
              RESOLVED BY FINAL AND BINDING INDIVIDUAL ARBITRATION AND REQUIRING YOU TO
              FOREGO JURY TRIALS, CLASS OR COLLECTIVE ACTIONS OR PROCEEDINGS, AND ALL OTHER
              TYPES OF COURT PROCEEDINGS OF ANY KIND, SUBJECT TO LIMITED EXCEPTIONS. UNLESS
              YOU OPT-OUT IN ACCORDANCE WITH THE OPT-OUT PROCEDURES BELOW, YOU WILL BE BOUND
              BY THIS ARBITRATION AGREEMENT. BY ACCESSING, USING, AND/OR BUYING ANY PRODUCT
              THROUGH THE Platform, YOU EXPRESSLY ACKNOWLEDGE THAT YOU HAVE READ AND
              UNDERSTAND THE TERMS OF THE ARBITRATION AGREEMENT AND HAVE TAKEN TIME TO
              CONSIDER THE CONSEQUENCES OF THIS IMPORTANT DECISION.
            </strong>
          </p>
        </div>
      </>
    ),
  },
  {
    id: "user-obligations",
    title: "User Obligations",
    body: (
      <p>
        By downloading, accessing or using the Platform, you represent that you are at
        least eighteen (18) years old or the legal age of majority, whichever is greater,
        and you are agreeing to these Terms. You also agree to abide by all applicable
        local, state, and national laws and regulations with respect to your use of the
        Platform. You further represent you shall at all times provide true, accurate,
        current, and complete information (and updates thereto) when submitting
        information to Fashion District through the Platform. You shall only use the
        Platform as permitted by this Agreement, and you shall not use the Platform or the
        Content for any commercial, political, obscene, illegal, or inappropriate purpose.
        Fashion District reserves the right, in its sole discretion, to terminate your
        access to the Platform for any or no reason. If you register for an account on the
        Platform, you may be required to designate an email address and password, and
        there may be additional requirements as designated by Fashion District from time
        to time. You agree to assume all responsibility concerning your use of the
        Platform, including all activity occurring through your password (and related
        account access). You shall immediately notify Fashion District if you suspect or
        become aware of any loss, theft, or unauthorized use of your password.
      </p>
    ),
  },
  {
    id: "purchases",
    title: "Purchases through the Platform",
    body: (
      <>
        <p>
          All purchases made through the Platform are subject to our acceptance. This
          means that we may refuse to accept or may cancel any transaction, in our sole
          discretion, and without liability to you or any third party. The Platform does
          not permit orders from dealers, wholesalers, or other customers who intend to
          resell items offered on the Platform. Fashion District expressly conditions its
          acceptance of your order on your agreement to these Terms, and to all additional
          terms and conditions that are provided to you on the Platform that govern your
          purchase of certain Products. By ordering Products through the Platform, you
          agree to provide true, accurate, current, and complete information. Fashion
          District reserves the right without prior notice to discontinue or change
          specifications and prices on Products offered on and outside of the site without
          incurring any obligation to you. Prices and availability are subject to change
          without prior notice, and Fashion District reserves the right to revoke any offer
          to correct any errors, inaccuracies, or omissions.
        </p>
        <p>
          Fashion District wants you to be satisfied with your purchases from this
          Platform. If you wish to return a product, please review our{" "}
          <Link href="/return-policy">Return Policy</Link>, which are incorporated herein
          by reference.
        </p>
      </>
    ),
  },
  {
    id: "ownership",
    title: "Platform Ownership and Content",
    body: (
      <p>
        The Platform contains materials including, but not limited to, text, images,
        designs, photographs, videos, audio clips, graphics, button icons, pictures,
        advertising copy, URLs, technology, software, and the overall arrangement or
        &ldquo;look and feel&rdquo; of such materials including copyrightable material, as
        well as trademarks, logos, and service marks that belong to either Fashion
        District, its licensors, licensees or other third parties (collectively the
        &ldquo;Content&rdquo;). The Platform and the Content are owned, licensed, or
        controlled by Fashion District, its licensors, and certain other third parties,
        and all right, title, interest in and to the Content and the Platform are the
        property of Fashion District, its licensors, or certain other third parties and
        are protected by Ghanaian and international copyright, trademark, trade dress,
        patent or other intellectual property rights and laws to the fullest extent
        possible. By using the Platform, you will not obtain any ownership or intellectual
        property or other interest in any item or content on the Platform. Subject to your
        agreement and compliance with this Agreement, Fashion District grants you a
        limited, non-exclusive, non-transferrable, non-assignable, revocable license to
        access, display, view, and use the Content on the Platform for your own personal,
        non-commercial use only. You agree that Fashion District may immediately and,
        without notice to you, suspend or terminate the availability of the Platform, its
        Content, or the Products without any liability to you or any third party.
      </p>
    ),
  },
  {
    id: "user-generated-content",
    title: "User-Generated Content",
    body: (
      <p>
        By submitting or posting any materials or content on the Site
        (&ldquo;User-Generated Content&rdquo;), you grant to Fashion District a perpetual,
        irrevocable, royalty-free, worldwide,, sub-licensable and transferable license to
        copy, publish, translate, modify, reformat, create derivative works from,
        distribute, reproduce, and sublicense such materials or any parts of such
        materials. You hereby represent, warrant and covenant that any User-Generated
        Content you provide does not violate any law or the rights of any third party, and
        you have full right to grant Fashion District the license specified above. Fashion
        District shall be entitled to use any User-Generated Content without incurring
        obligations of confidentiality, attribution or compensation to you.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of Liability; Disclaimer of Warranties",
    body: (
      <p>
        <strong>LIMITATION OF LIABILITY; DISCLAIMER OF WARRANTIES.</strong> EXCEPT WHERE
        OTHERWISE INAPPLICABLE OR PROHIBITED BY LAW, THE Platform, AND ALL CONTENT,
        PRODUCTS, AND OTHER INFORMATION ON OR ACCESSIBLE FROM OR THROUGH THIS Platform ARE
        PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;, WITHOUT WARRANTY OF
        ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED
        WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT,
        SECURITY OR ACCURACY. FASHION DISTRICT DOES NOT WARRANT THAT: (1) THE INFORMATION
        ON THE Platform IS CORRECT, ACCURATE OR RELIABLE; (2) THE FUNCTIONS CONTAINED ON
        THE Platform WILL BE UNINTERRUPTED OR ERROR-FREE; OR (3) DEFECTS WILL BE
        CORRECTED, OR THAT THE Platform OR THE SERVER THAT MAKES IT AVAILABLE IS FREE OF
        VIRUSES OR OTHER HARMFUL COMPONENTS. IN NO EVENT SHALL FASHION DISTRICT OR ITS
        OFFICERS, DIRECTORS, SHAREHOLDERS, EMPLOYEES, INDEPENDENT CONTRACTORS, OR AGENTS BE
        LIABLE FOR ANY INDIRECT, SPECIAL, INCIDENTAL, EXEMPLARY, CONSEQUENTIAL, OR PUNITIVE
        DAMAGES, UNDER ANY CAUSE OF ACTION WHATSOEVER INCLUDING, BUT NOT LIMITED TO,
        CONTRACT, TORT, STRICT LIABILITY, WARRANTY, OR OTHERWISE, FOR ANY CLAIM, CAUSE OF
        ACTION, FEE, EXPENSE, COST, OR LOSS ARISING FROM OR RELATED TO THIS AGREEMENT, THE
        PRIVACY POLICY, THE RETURN POLICY, THE SHIPPING POLICY, THE PRODUCTS, OR YOUR USE
        OF THE Platform OR ANY PRODUCTS. FASHION DISTRICT DOES NOT MANUFACTURE, INSPECT,
        LABEL, OR CONTROL SELLER PRODUCTS AND DOES NOT GUARANTEE THEIR QUALITY, SAFETY,
        LEGALITY, AUTHENTICITY, OR SUITABILITY. TO THE MAXIMUM EXTENT PERMITTED BY LAW,
        FASHION DISTRICT DISCLAIMS ALL WARRANTIES REGARDING SELLER PRODUCTS, WHETHER
        EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY,
        FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. ANY WARRANTIES (IF OFFERED)
        ARE PROVIDED BY THE SELLER, NOT FASHION DISTRICT.
      </p>
    ),
  },
  {
    id: "dispute-resolution",
    title: "Dispute Resolution",
    body: (
      <>
        <p>
          <strong>
            Dispute Resolution: Binding Individual Arbitration &amp; Class Action/Jury
            Trial Waiver (&ldquo;Arbitration Agreement&rdquo;)
          </strong>
        </p>
        <p>
          References to &ldquo;Fashion District&rdquo;, &ldquo;you&rdquo;, &ldquo;we&rdquo;,
          and &ldquo;us&rdquo; in this Arbitration Agreement include our respective
          predecessors in interest, successors, and assigns, as well as our respective past,
          present, and future parents, subsidiaries and affiliates; those entities and our
          respective agents, employees, licensees, licensors, and providers of content as of
          the time your or our claim arises.
        </p>

        <p>
          <strong>
            Section 1: Mandatory Individual Arbitration: Any dispute, claim, or controversy
            arising out of or relating in any way to your visit to, or use of, the
            Platform, the Products, any purchase, the Services, or otherwise related to the
            Terms, including those relating to the formation, breach, termination,
            enforcement, interpretation, validity, scope, or applicability of the Terms and
            this Arbitration Agreement (collectively, &ldquo;Dispute&rdquo; or
            &ldquo;Disputes&rdquo;), whether such Disputes arose on or subsequent to you
            entering these Terms, and if not resolved through the informal dispute
            resolution procedure set forth below, shall be exclusively resolved by
            individual, binding arbitration in accordance with this Arbitration Agreement.
          </strong>{" "}
          The arbitrator, and not any state, superior or lower court or agency, shall have
          exclusive authority to resolve any Disputes relating to the interpretation,
          applicability, enforceability, or formation of this Arbitration Agreement,
          including any claim that all or any part of this Arbitration Agreement is void or
          voidable. The arbitrator shall also be responsible for determining all threshold
          arbitrability issues, including issues relating to whether these Terms are
          unconscionable or illusory, in whole or in part, and any defense to arbitration,
          including waiver, delay, laches, or estoppel.
        </p>
        <p>
          Notwithstanding the foregoing and the Class Action/Jury Trial Waiver below, you
          and Fashion District each retain the right to seek injunctive or other equitable
          relief in a court of competent jurisdiction to prevent the actual or threatened
          infringement, misappropriation or violation of a party&rsquo;s copyrights,
          trademarks, trade secrets, patents, or other intellectual property rights. Any
          legal action by Fashion District against a non-consumer or its interactions with
          governmental and regulatory authorities shall not be subject to arbitration.
          Either party may also elect to have Disputes heard in small claims court seeking
          only individualized relief, so long as the action is not removed or appealed to a
          court of general jurisdiction.
        </p>

        <p>
          <strong>
            Section 2: Class Action/Jury Trial Waiver: You and Fashion District agree that,
            to the fullest extent permitted by law, each party is waiving the right to a
            trial by jury or to participate as a plaintiff, claimant, or class member in any
            class, collective, consolidated, private attorney general, or representative
            proceeding.
          </strong>{" "}
          This means that you and Fashion District may not bring a claim on behalf of a
          class or group and may not bring a claim on behalf of any other person unless
          doing so as a parent, guardian, or ward of a minor or in another similar capacity
          for an individual who cannot otherwise bring their own individual claim. This
          also means that you and Fashion District may not participate in any class,
          collective, consolidated (other than any batching procedures conducted by the
          arbitral forum), private attorney general, or representative proceeding brought
          by any third party.
        </p>
        <p>
          Unless both you and Fashion District agree in writing, any arbitration will be
          conducted only on an individual basis and not in a class, collective,
          consolidated (other than any batching procedures conducted by the arbitral
          forum), or representative proceeding. If any court or arbitrator determines that
          this Class Action/Jury Trial Waiver is void or unenforceable for any reason or
          that an arbitration can proceed on a class basis, then the Arbitration Agreement
          shall be deemed null and void in its entirety, and you and Fashion District shall
          be deemed not to have agreed to arbitrate Disputes.
        </p>
        <p>
          To the extent that any claims are allowed to proceed on a class, collective,
          consolidated (other than any batching procedures conducted by the arbitral
          forum), or representative basis, such claims must be litigated in a state,
          superior or lower court of competent jurisdiction in Greater Accra, Ghana, and the
          parties agree that litigation of those claims shall be stayed pending the outcome
          of any individual claims in arbitration.
        </p>
        <p>
          Notwithstanding the foregoing, you or Fashion District may participate in a
          class-wide settlement.
        </p>

        <p>
          <strong>Section 3: Opt-Out Procedures:</strong> You shall have thirty (30) days
          from the earlier of the date that you: (i) first access the Platform; (ii) first
          purchase a Product; or (iii) first provide information to the Platform to opt out
          of this Arbitration Agreement. To opt out, you must send us a written opt-out
          notice (&ldquo;Opt-Out Notice&rdquo;) by email at <Email /> within 30 days after
          the earlier of: (1) the date you first accessed the Platform; (2) the date you
          first purchased a Product; or (3) the date you first provided information to the
          Platform after the Effective Date of these Terms (&ldquo;Opt-Out Period&rdquo;).
          The Opt-Out Notice must contain your full legal name, your complete mailing and
          email address and phone number, and a clear statement that you wish to opt out of
          this Arbitration Agreement. If your Opt-Out Period has passed, you are not
          eligible to opt out of this Arbitration Agreement. If you opt out of this
          Arbitration Agreement, all other provisions of the Terms will continue to apply
          to you. Additionally, if you opt out of this Arbitration Agreement, you may still
          be bound to previous versions of this Arbitration Agreement by reason of your
          separate agreement to those previous versions. In other words, opting out of this
          Arbitration Agreement shall have no effect on any previous, other, or future
          arbitration agreements you may enter into with Fashion District. As stated above,
          if you do not opt out of this Arbitration Agreement within the Opt-Out Period,
          then you will be bound to the terms and conditions of this Arbitration Agreement
          which shall supersede and replace in its entirety all previous versions of
          Fashion District&rsquo;s arbitration agreements and class action provisions.
        </p>

        <h3>Section 4: Rules &amp; Governing Law</h3>
        <p>
          Except as otherwise required by applicable law, these Terms and any dispute
          arising out of or relating to them will be governed by the laws of Ghana, without
          regard to conflict of law principles.
        </p>
        <p>
          <strong>
            Mandatory Pre-Arbitration Notice and Informal Dispute Resolution Procedures:
          </strong>{" "}
          You and we agree that good-faith, informal efforts to resolve disputes often can
          result in a prompt, cost-effective and mutually beneficial outcome. Therefore, in
          the event of a Dispute, you and Fashion District each agree to send the other
          party a written Notice of Dispute (&ldquo;Notice of Dispute&rdquo; or
          &ldquo;Notice&rdquo;). A Notice of Dispute from you to Fashion District must be
          emailed to <Email /> (&ldquo;Notice Address&rdquo;). Any Notice of Dispute must
          include (i) the claimant&rsquo;s full legal name, complete mailing address, and
          email address; (ii) a description of the nature and basis of the claim or
          dispute; (iii) if you are submitting the Notice, any relevant facts regarding your
          use of the Platform, including whether you have created an account with or
          receive any emails associated with the Platform and/or if you have made a
          purchase from the Platform, and if so, the date(s) of the purchase(s); and (iv) a
          personally signed statement from the claimant (and not their counsel) verifying
          the accuracy of the contents of the Notice. The Notice must be individualized,
          meaning it can concern only your dispute and no other person&rsquo;s dispute.
          Fashion District will send any Notice of Dispute to you at the email address or
          mailing address it has for you, if any.
        </p>
        <p>
          After receipt of a Notice of Dispute, the parties shall engage in a good faith
          effort to resolve the Dispute for a period of 60 days (which can be extended by
          agreement). You and we agree that, after receipt of the Notice of Dispute, the
          recipient may request an individualized telephone or video settlement conference
          (which can be held after the 60-day period) and both parties will attend (with
          counsel, if represented). You and we agree that the parties (and counsel, if
          represented) shall work cooperatively to schedule the conference at the earliest
          mutually-convenient time and to seek to reach a resolution.
        </p>
        <p>
          Compliance with this Mandatory Pre-Arbitration Notice and Informal Dispute
          Resolution Procedures section is a condition precedent to initiating arbitration.
          Any applicable limitations period (including statute of limitations) and any
          filing fee deadlines shall be tolled while the parties engage in the informal
          dispute resolution procedures set forth in this subsection. All of the Mandatory
          Pre-Arbitration Notice and Informal Dispute Resolution Procedures are essential so
          that you and Fashion District have a meaningful opportunity to resolve disputes
          informally. If any aspect of these requirements has not been met, the parties
          agree that a court of competent jurisdiction may enjoin the filing or prosecution
          of an arbitration. If an arbitration is already pending, the arbitrator or a court
          of competent jurisdiction may determine whether the arbitration may be
          administratively stayed pending the court&rsquo;s determination. Nothing in this
          paragraph limits the right of a party to seek damages for non-compliance with
          these Procedures in arbitration.
        </p>
        <p>
          If the parties cannot resolve the Dispute through the Informal Dispute Resolution
          Procedures above, you and Fashion District each agree that all Disputes shall be
          resolved exclusively through final and binding individual arbitration, rather than
          in court. The parties may agree to waive hearings and resolve Claims through
          submission of documents. Any arbitration hearing will be conducted remotely by
          telephone or video conference to the extent possible, but if the arbitrator
          determines, or the parties agree, that a hearing should be conducted in person,
          the arbitration hearing will take place as close to your residence as
          practicable, or another agreed upon locale.
        </p>
        <p>
          All Disputes shall be submitted to Ghana Arbitration Centre for arbitration before
          one arbitrator. The arbitration will be administered by Ghana Arbitration Centre
          in accordance with its rules and procedures, including any supplementary rules and
          fee schedules, then in effect (the &ldquo;Rules&rdquo;), except as modified by this
          Arbitration Agreement. Ghana Arbitration Centre&rsquo;s Rules are available at{" "}
          <a href="https://www.arbitrationcentregh.com/rules" target="_blank" rel="noopener noreferrer">
            https://www.arbitrationcentregh.com/rules
          </a>{" "}
          . A party who desires to initiate arbitration must provide the other party with a
          written Demand for Arbitration as specified in the Rules. A form for exploring
          arbitration proceedings is available on Ghana Arbitration Centre&rsquo;s Platform
          at{" "}
          <a href="https://arbitrationcentregh.com" target="_blank" rel="noopener noreferrer">
            https://arbitrationcentregh.com
          </a>{" "}
          . You and we agree that the party initiating arbitration must submit a
          certification that they have complied with and completed the Mandatory
          Pre-Arbitration Notice and Informal Dispute Resolution Procedures requirements
          referenced above, and that they are a party to the Arbitration Agreement enclosed
          with or attached to the demand for arbitration. The demand for arbitration and
          certification must be personally signed by the party initiating arbitration (and
          their counsel, if represented). The parties agree that submission of the
          certification shall be required for the claim to be deemed properly filed. For
          additional information on how to commence an arbitration proceeding, you can
          contact Ghana Arbitration Centre.
        </p>
        <p>
          If 20 or more similar arbitration demands presented by or with the assistance,
          coordination, or cooperation of the same law firm, group of law firms,
          cooperating law firms, or organization are allowed to be submitted for
          arbitration, Ghana Arbitration Centre shall: (i) administer the arbitration
          demands in at least 20 batches, with the discretion to create additional batches
          if Ghana Arbitration Centre finds that they are necessary to facilitate the
          efficient resolution of demands; and (ii) apply a single initial filing fee and
          administrative fee per batch for each side with respect to the fees set forth in
          Ghana Arbitration Centre&rsquo;s then-current Arbitration Fee Schedule. You agree
          to cooperate in good faith to implement this batch approach (the &ldquo;ADR
          Batching Procedure&rdquo;) to facilitate the efficient resolution of claims. This
          ADR Batching Procedure shall in no way be interpreted as authorizing class
          arbitrations of any kind. Fashion District reserves all rights and defenses as to
          each and any demand and claimant. If any court or arbitrator determines that this
          ADR Batching Procedure is void or unenforceable for any reason or that an
          arbitration can proceed on a class basis, then the Arbitration Agreement shall be
          deemed null and void in its entirety, and you and Fashion District shall be deemed
          not to have agreed to arbitrate Disputes.
        </p>
        <p>
          Notwithstanding any choice of law or other provision in these Terms, the parties
          agree and acknowledge that this Arbitration Agreement evidences a transaction
          involving interstate commerce and that the Alternative Dispute Resolution Act,
          2010 (&ldquo;ADR&rdquo;), will govern its interpretation and enforcement and any
          proceedings under it. It is the intent of the parties that the ADR and the Rules
          shall prevail to the fullest extent permitted by law. If the ADR and the Rules are
          found to not apply to any issue that arises under this Arbitration Agreement, then
          that issue shall be resolved under the laws of Ghana.
        </p>
        <p>
          At the conclusion of the arbitration proceeding, the arbitrator shall issue a
          reasoned written decision sufficient to explain the essential findings and
          conclusions on which the award is based. The arbitrator&rsquo;s award may be
          confirmed and entered as a judgment in any court of competent jurisdiction.
        </p>
        <p>
          As in court, you and Fashion District agree that any counsel representing a party
          in arbitration certifies when initiating and proceeding in arbitration that they
          are complying with the requirements of High Court (Civil Procedure) Rules, 2004
          (C.I. 47) and any applicable state laws of similar import, including
          certification that the claim or relief sought is neither frivolous nor brought for
          an improper purpose. The arbitrator is authorized to impose any sanctions under
          Ghana Arbitration Centre&rsquo;s Rules, High Court (Civil Procedure) Rules, 2004
          (C.I. 47), or applicable state law, against all appropriately represented parties
          and counsel.
        </p>
        <p>
          Except as expressly provided in the Arbitration Agreement, the arbitrator may
          grant any remedy, relief, or outcome that the parties could have received in
          court, including awards of attorneys&rsquo; fees and costs, in accordance with
          applicable law.
        </p>
        <p>
          If any Dispute is determined not to be subject to arbitration or resolution in
          small claims court, the exclusive jurisdiction and venue for proceedings
          concerning such Dispute shall be the state, superior or lower courts of competent
          jurisdiction in Greater Accra, Ghana.
        </p>
        <p>
          <strong>Arbitrator&rsquo;s Fees:</strong> You and we agree that arbitration
          should be cost-effective for all parties and that any party may engage with Ghana
          Arbitration Center and/or the arbitrator to address the apportionment of the
          arbitrator&rsquo;s fees.
        </p>
        <p>
          <strong>Confidentiality:</strong> The parties agree that the arbitrator is
          authorized, upon either party&rsquo;s request, to issue an order requiring that
          confidential information of either party disclosed during the arbitration
          (whether in documents or orally) may not be used or disclosed except in connection
          with the arbitration or a proceeding to enforce the arbitration award and that any
          permitted court filing of confidential information must be done under seal to the
          furthest extent permitted by law.
        </p>
        <p>
          <strong>Requirement of Individualized Relief:</strong> The parties agree that the
          arbitrator is authorized to award declaratory or injunctive relief only in favor
          of the individual party seeking relief and only to the extent necessary to
          provide relief warranted by that party&rsquo;s individual claim. If any of the
          prohibitions on non-individualized declaratory or injunctive relief, class,
          representative, and private attorney general claims, or consolidation set forth
          under this Arbitration Agreement are found to be unenforceable with respect to a
          particular claim or with respect to a particular request for relief (such as a
          request for injunctive relief sought with respect to a particular claim), then,
          after exhaustion of all appeals, the parties agree such a claim or request for
          relief shall be decided by a court of competent jurisdiction, after all other
          arbitrable claims and requests for relief are arbitrated.
        </p>
        <p>
          You agree that any arbitrations between you and Fashion District will be subject
          to this Arbitration Agreement and not to any prior arbitration agreement you had
          with Fashion District, and, notwithstanding any provision in these Terms to the
          contrary, you agree that this Arbitration Agreement amends any prior arbitration
          agreement you had with Fashion District.
        </p>

        <p>
          <strong>Section 5: Opt-Out of Future Changes to Arbitration Agreement:</strong>{" "}
          Notwithstanding any provision to the contrary, if Fashion District makes any
          future change to this Arbitration Agreement (other than a change to the Notice
          Address), you may reject any such change by sending Fashion District an email to{" "}
          <Email /> within 30 days of the posting of the amended arbitration agreement that
          provides: (i) your full legal name, (ii) your complete mailing address, (iii) your
          phone number, (iv) and, if applicable, the username or email address associated
          with any potential account on the Fashion District Platform. It must include a
          statement, personally signed by you, that you wish to reject the change to the
          Arbitration Agreement. This is not an opt out of arbitration altogether.
        </p>

        <p>
          <strong>Section 6: Severability &amp; Survival:</strong> If any provision of this
          Arbitration Agreement, or a portion thereof, is found to be void, invalid, or
          otherwise unenforceable, then that portion shall be deemed to be severable and, if
          possible, superseded by a valid, enforceable provision, or portion thereof, that
          matches the intent of the original provision, or portion thereof, as closely as
          possible. The remainder of this Arbitration Agreement shall continue to be
          enforceable and valid according to the terms contained herein. Notwithstanding the
          foregoing, as set forth above, if any court or arbitrator determines that the ADR
          Batching Procedure is void or unenforceable for any reason or that an arbitration
          can proceed on a class basis, then, after exhaustion of all appeals, the
          Arbitration Agreement shall be deemed null and void in its entirety.
        </p>
        <p>
          This Arbitration Agreement shall survive termination of these Terms. Except as
          provided in the opt-out provisions set forth in above, the terms and conditions of
          this Arbitration Agreement shall supersede and replace any and all previous
          arbitration and class action/jury waiver agreements you may have entered into
          with Fashion District.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title={[
        "Terms of",
        <em key="s" className="italic text-gold-deep">
          Service
        </em>,
      ]}
      meta="Effective October 31, 2026"
      intro={
        <p>
          Fashion District Terms and Conditions. These Terms are a binding agreement
          between you and SunVision Ltd, which operates the Fashion District app and
          platform. Please read them carefully, including the arbitration agreement.
        </p>
      }
      sections={sections}
    />
  );
}
