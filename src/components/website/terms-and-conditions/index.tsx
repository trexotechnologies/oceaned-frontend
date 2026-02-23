import SectionWrapper from "@/components/shared/SectionWrapper";

export default function TermsAndConditionsPage() {
  return (
    <div className=" px-6 py-12 mt-20">
      <SectionWrapper className="relative bg-fade-primary pb-10 pt-12 md:pt-1">
        <h1 className="text-3xl font-semibold mb-6">Terms & Conditions</h1>

        <section className="space-y-6 text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-xl font-medium mb-3">
              Service Disclaimer & Agreement of Understanding.
            </h2>
            <ol className="list-decimal list-inside space-y-3">
              <li>
                Oceaned does not guarantee admission into any university, nor
                the approval of any visa application. Final decisions regarding
                admissions are made solely by universities, and visa approvals
                are at the discretion of the consular or immigration authorities
                of the respective countries.
              </li>
              <li>
                Oceaned does not sell admission letters, scholarships, or visas.
                All fees paid are strictly for consulting and professional
                support services, including document review, strategy
                development, application guidance, and visa coaching.
              </li>
              <li>
                The goal of Oceaned&apos;s services is to strengthen study
                applications through expert advice, editing, and submission
                strategy in order to improve the client&apos;s chances of
                success. While Oceaned maintains a high success rate, outcomes
                are not guaranteed.
              </li>
              <li>
                Service fees are non-refundable and do not include third-party
                costs such as university application fees, standardized test
                fees, visa fees, or medical examination costs.
              </li>
              <li>
                Providing false or misleading information may result in
                rejection by universities or visa officers. Oceaned will not be
                held responsible for such outcomes.
              </li>
              <li>
                Oceaned operates in good faith and provides professional
                services to the best of its ability and knowledge. Oceaned and
                its representatives cannot be held legally or financially liable
                for outcomes beyond their control, including but not limited to:
                <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                  <li>Admission denials</li>
                  <li>Visa rejections</li>
                  <li>Delays in responses from institutions or embassies</li>
                  <li>
                    Changes in immigration policies or institutional
                    requirements
                  </li>
                </ul>
              </li>
              <li>
                This agreement is made in fairness, professionalism, and respect
                for the time, expertise, and guidance that Oceaned invests into
                each application.
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-xl font-medium mb-3">Refund Policy</h2>
            <p className="mb-4">
              Oceaned Study Abroad offers refunds only in specific and limited
              circumstances, and only when no substantial work has been
              completed and no university or scholarship application has been
              submitted.
            </p>

            <p className="font-medium mb-2">
              A refund will not be granted under the following conditions:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>
                If the client receives a rejection letter, this confirms that
                the application was submitted and processed. No refund will be
                issued, as the outcome is beyond Oceaned&apos;s control.
              </li>
              <li>
                If the client fails to provide required documents, causes
                unreasonable delays, or withdraws after work has begun.
              </li>
              <li>
                If the client changes their decision after document review,
                school selection, or application submission has started.
              </li>
              <li>
                If admission or visa is denied by the respective institutions or
                immigration authorities.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-medium mb-3">
              Oceaned&apos;s Inability to Provide a Rejection Letter
            </h2>
            <p>
              If, after payment confirmation, Oceaned is unable to submit an
              application and cannot provide evidence of rejection (such as an
              official email or letter from a university or scholarship body),
              the client may be eligible for a full refund of all fees paid,
              including school application fees where applicable.
            </p>
          </div>

          <div className="pt-6 border-t">
            <p className="font-medium">
              By making payment for this service, the client confirms that they
              have read, understood, and agreed to all the terms and conditions
              stated above.
            </p>
          </div>
        </section>
      </SectionWrapper>
    </div>
  );
}
