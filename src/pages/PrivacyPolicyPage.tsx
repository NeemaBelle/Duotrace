import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

export function PrivacyPolicyPage({ onBack }: PrivacyPolicyPageProps) {
  return (
    <div>
      <div className="sticky top-0 z-10 bg-[#0b1628]/95 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-3xl mx-auto px-5 pt-6 pb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/50 text-sm font-medium hover:text-white/80 transition-colors -ml-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <h1 className="text-white text-2xl sm:text-3xl font-bold mt-2">PRIVACY POLICY</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-10">
      <div className="prose-policy">
        <p className="text-white/40 text-sm mb-10">Last updated July 08, 2026</p>

        <p>
          This Privacy Notice for <strong>Duotrace</strong> ("we," "us," or "our") describes how and why we might
          access, collect, store, use, and/or share ("process") your personal information when you use our services
          ("Services"), including when you:
        </p>
        <ul>
          <li>
            Visit our website at{' '}
            <a href="https://playduotrace.com/" target="_blank" rel="noopener noreferrer">
              https://playduotrace.com/
            </a>{' '}
            or any website of ours that links to this Privacy Notice
          </li>
          <li>
            Use Duotrace. This game is a logic-based puzzle in which players solve connected shapes made of nodes and
            straight-line segments. The objective is to trace every segment exactly twice in one continuous path without
            exceeding the two-trace limit for any segment. Players progress through increasingly challenging levels that
            test spatial reasoning, planning, and problem-solving skills.
          </li>
          <li>Engage with us in other related ways, including any marketing or events</li>
        </ul>
        <p>
          <strong>Questions or concerns?</strong> Reading this Privacy Notice will help you understand your privacy
          rights and choices. We are responsible for making decisions about how your personal information is processed.
          If you do not agree with our policies and practices, please do not use our Services. If you still have any
          questions or concerns, please contact us at{' '}
          <a href="mailto:info@playduotrace.com">info@playduotrace.com</a>.
        </p>

        <h2>SUMMARY OF KEY POINTS</h2>
        <p>
          <em>
            This summary provides key points from our Privacy Notice, but you can find out more details about any of
            these topics by using our{' '}
            <a href="#toc">table of contents</a> below to find the section you are looking for.
          </em>
        </p>
        <p>
          <strong>What personal information do we process?</strong> When you visit, use, or navigate our Services, we
          may process personal information depending on how you interact with us and the Services, the choices you make,
          and the products and features you use.
        </p>
        <p>
          <strong>Do we process any sensitive personal information?</strong> We do not process sensitive personal
          information.
        </p>
        <p>
          <strong>Do we collect any information from third parties?</strong> We do not collect any information from
          third parties.
        </p>
        <p>
          <strong>How do we process your information?</strong> We process your information to provide, improve, and
          administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We
          may also process your information for other purposes with your consent.
        </p>
        <p>
          <strong>In what situations and with which parties do we share personal information?</strong> We may share
          information in specific situations and with specific third parties.
        </p>
        <p>
          <strong>How do we keep your information safe?</strong> We have adequate organizational and technical
          processes and procedures in place to protect your personal information. However, no electronic transmission
          over the internet or information storage technology can be guaranteed to be 100% secure.
        </p>
        <p>
          <strong>What are your rights?</strong> Depending on where you are located geographically, the applicable
          privacy law may mean you have certain rights regarding your personal information.
        </p>
        <p>
          <strong>How do you exercise your rights?</strong> The easiest way to exercise your rights is by submitting a{' '}
          <a
            href="https://app.termly.io/dsar/2d0fc678-51f0-4e71-9ebd-6b672167b4f5"
            target="_blank"
            rel="noopener noreferrer"
          >
            data subject access request
          </a>
          , or by contacting us. We will consider and act upon any request in accordance with applicable data
          protection laws.
        </p>
        <p>
          Want to learn more about what we do with any information we collect?{' '}
          <a href="#toc">Review the Privacy Notice in full</a>.
        </p>

        <h2 id="toc">TABLE OF CONTENTS</h2>
        <ol className="toc-list">
          <li><a href="#infocollect">WHAT INFORMATION DO WE COLLECT?</a></li>
          <li><a href="#infouse">HOW DO WE PROCESS YOUR INFORMATION?</a></li>
          <li><a href="#legalbases">WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR PERSONAL INFORMATION?</a></li>
          <li><a href="#whoshare">WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</a></li>
          <li><a href="#3pwebsites">WHAT IS OUR STANCE ON THIRD-PARTY WEBSITES?</a></li>
          <li><a href="#inforetain">HOW LONG DO WE KEEP YOUR INFORMATION?</a></li>
          <li><a href="#infosafe">HOW DO WE KEEP YOUR INFORMATION SAFE?</a></li>
          <li><a href="#infominors">DO WE COLLECT INFORMATION FROM MINORS?</a></li>
          <li><a href="#privacyrights">WHAT ARE YOUR PRIVACY RIGHTS?</a></li>
          <li><a href="#DNT">CONTROLS FOR DO-NOT-TRACK FEATURES</a></li>
          <li><a href="#uslaws">DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?</a></li>
          <li><a href="#policyupdates">DO WE MAKE UPDATES TO THIS NOTICE?</a></li>
          <li><a href="#contact">HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</a></li>
          <li><a href="#request">HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?</a></li>
        </ol>

        <h2 id="infocollect">1. WHAT INFORMATION DO WE COLLECT?</h2>
        <h3>Personal information you disclose to us</h3>
        <p>
          <em>
            <strong>In Short:</strong> We collect personal information that you provide to us.
          </em>
        </p>
        <p>
          We collect personal information that you voluntarily provide to us when you register on the Services, express
          an interest in obtaining information about us or our products and Services, when you participate in activities
          on the Services, or otherwise when you contact us.
        </p>
        <p>
          <strong>Personal Information Provided by You.</strong> The personal information we collect may include:
        </p>
        <ul>
          <li>email addresses</li>
          <li>usernames</li>
          <li>passwords</li>
        </ul>
        <p>
          <strong>Sensitive Information.</strong> We do not process sensitive information.
        </p>
        <p>
          All personal information that you provide to us must be true, complete, and accurate, and you must notify us
          of any changes to such personal information.
        </p>

        <h3>Information automatically collected</h3>
        <p>
          <em>
            <strong>In Short:</strong> Some information — such as your Internet Protocol (IP) address and/or browser
            and device characteristics — is collected automatically when you visit our Services.
          </em>
        </p>
        <p>
          We automatically collect certain information when you visit, use, or navigate the Services. This information
          does not reveal your specific identity but may include device and usage information, such as your IP address,
          browser and device characteristics, operating system, language preferences, referring URLs, device name,
          country, location, information about how and when you use our Services, and other technical information.
        </p>
        <p>The information we collect includes:</p>
        <ul>
          <li>
            <em>Log and Usage Data.</em> Log and usage data is service-related, diagnostic, usage, and performance
            information our servers automatically collect when you access or use our Services. This log data may include
            your IP address, device information, browser type and settings, and information about your activity in the
            Services (such as date/time stamps, pages and files viewed, searches, and other actions you take).
          </li>
        </ul>

        <h2 id="infouse">2. HOW DO WE PROCESS YOUR INFORMATION?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We process your information to provide, improve, and administer our Services,
            communicate with you, for security and fraud prevention, and to comply with law.
          </em>
        </p>
        <p>
          <strong>We process your personal information for a variety of reasons, including:</strong>
        </p>
        <ul>
          <li>
            <strong>To facilitate account creation and authentication and otherwise manage user accounts.</strong> We
            may process your information so you can create and log in to your account.
          </li>
          <li>
            <strong>To request feedback.</strong> We may process your information when necessary to request feedback
            and to contact you about your use of our Services.
          </li>
          <li>
            <strong>To send you marketing and promotional communications.</strong> We may process the personal
            information you send to us for our marketing purposes, in accordance with your marketing preferences. You
            can opt out of our marketing emails at any time.
          </li>
          <li>
            <strong>To deliver targeted advertising to you.</strong> We may process your information to develop and
            display personalized content and advertising tailored to your interests, location, and more.
          </li>
          <li>
            <strong>To protect our Services.</strong> We may process your information as part of our efforts to keep
            our Services safe and secure, including fraud monitoring and prevention.
          </li>
          <li>
            <strong>To identify usage trends.</strong> We may process information about how you use our Services to
            better understand how they are being used so we can improve them.
          </li>
          <li>
            <strong>To determine the effectiveness of our marketing and promotional campaigns.</strong>
          </li>
          <li>
            <strong>To save or protect an individual's vital interest.</strong> We may process your information when
            necessary to save or protect an individual's vital interest, such as to prevent harm.
          </li>
        </ul>

        <h2 id="legalbases">3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We only process your personal information when we believe it is necessary and we
            have a valid legal reason (i.e., legal basis) to do so under applicable law.
          </em>
        </p>
        <p>
          <em>
            <strong>
              <u>If you are located in the EU or UK, this section applies to you.</u>
            </strong>
          </em>
        </p>
        <p>
          The GDPR and UK GDPR require us to explain the valid legal bases we rely on in order to process your personal
          information. As such, we may rely on the following legal bases:
        </p>
        <ul>
          <li>
            <strong>Consent.</strong> We may process your information if you have given us permission to use your
            personal information for a specific purpose. You can withdraw your consent at any time.
          </li>
          <li>
            <strong>Legitimate Interests.</strong> We may process your information when we believe it is reasonably
            necessary to achieve our legitimate business interests, including to send users information about special
            offers, develop personalized advertising, analyze how our Services are used, support our marketing
            activities, diagnose problems and prevent fraudulent activities.
          </li>
          <li>
            <strong>Legal Obligations.</strong> We may process your information where we believe it is necessary for
            compliance with our legal obligations.
          </li>
          <li>
            <strong>Vital Interests.</strong> We may process your information where we believe it is necessary to
            protect your vital interests or the vital interests of a third party.
          </li>
        </ul>
        <p>
          <em>
            <strong>
              <u>If you are located in Canada, this section applies to you.</u>
            </strong>
          </em>
        </p>
        <p>
          We may process your information if you have given us specific permission (express consent) or in situations
          where your permission can be inferred (implied consent). You can withdraw your consent at any time. In some
          exceptional cases, we may be legally permitted under applicable law to process your information without your
          consent.
        </p>

        <h2 id="whoshare">4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We may share information in specific situations described in this section and/or
            with the following third parties.
          </em>
        </p>
        <p>We may need to share your personal information in the following situations:</p>
        <ul>
          <li>
            <strong>Business Transfers.</strong> We may share or transfer your information in connection with, or
            during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion
            of our business to another company.
          </li>
          <li>
            <strong>Business Partners.</strong> We may share your information with our business partners to offer you
            certain products, services, or promotions.
          </li>
        </ul>

        <h2 id="3pwebsites">5. WHAT IS OUR STANCE ON THIRD-PARTY WEBSITES?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We are not responsible for the safety of any information that you share with
            third parties that we may link to or who advertise on our Services.
          </em>
        </p>
        <p>
          The Services may link to third-party websites, online services, or mobile applications and/or contain
          advertisements from third parties that are not affiliated with us. We do not make any guarantee regarding any
          such third parties, and we will not be liable for any loss or damage caused by the use of such third-party
          websites, services, or applications. You should review the policies of such third parties and contact them
          directly to respond to your questions.
        </p>

        <h2 id="inforetain">6. HOW LONG DO WE KEEP YOUR INFORMATION?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We keep your information for as long as necessary to fulfill the purposes
            outlined in this Privacy Notice unless otherwise required by law.
          </em>
        </p>
        <p>
          We will only keep your personal information for as long as it is necessary for the purposes set out in this
          Privacy Notice, unless a longer retention period is required or permitted by law. No purpose in this notice
          will require us keeping your personal information for longer than three (3) months past the termination of
          the user's account.
        </p>
        <p>
          When we have no ongoing legitimate business need to process your personal information, we will either delete
          or anonymize such information, or securely store your personal information and isolate it from any further
          processing until deletion is possible.
        </p>

        <h2 id="infosafe">7. HOW DO WE KEEP YOUR INFORMATION SAFE?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We aim to protect your personal information through a system of organizational
            and technical security measures.
          </em>
        </p>
        <p>
          We have implemented appropriate and reasonable technical and organizational security measures designed to
          protect the security of any personal information we process. However, no electronic transmission over the
          Internet or information storage technology can be guaranteed to be 100% secure. Although we will do our best
          to protect your personal information, transmission of personal information to and from our Services is at
          your own risk. You should only access the Services within a secure environment.
        </p>

        <h2 id="infominors">8. DO WE COLLECT INFORMATION FROM MINORS?</h2>
        <p>
          <em>
            <strong>In Short:</strong> We do not knowingly collect data from or market to children under 18 years of
            age.
          </em>
        </p>
        <p>
          We do not knowingly collect, solicit data from, or market to children under 18 years of age, nor do we
          knowingly sell such personal information. By using the Services, you represent that you are at least 18 or
          that you are the parent or guardian of such a minor and consent to such minor dependent's use of the
          Services. If we learn that personal information from users less than 18 years of age has been collected, we
          will deactivate the account and take reasonable measures to promptly delete such data from our records.
        </p>

        <h2 id="privacyrights">9. WHAT ARE YOUR PRIVACY RIGHTS?</h2>
        <p>
          <em>
            <strong>In Short:</strong> Depending on your state of residence in the US or in some regions, such as the
            EEA, UK, Switzerland, and Canada, you have rights that allow you greater access to and control over your
            personal information. You may review, change, or terminate your account at any time.
          </em>
        </p>
        <p>
          In some regions (like the EEA, UK, Switzerland, and Canada), you have certain rights under applicable data
          protection laws. These may include the right (i) to request access and obtain a copy of your personal
          information, (ii) to request rectification or erasure; (iii) to restrict the processing of your personal
          information; (iv) if applicable, to data portability; and (v) not to be subject to automated
          decision-making.
        </p>
        <p>
          If you are located in the EEA or UK and you believe we are unlawfully processing your personal information,
          you also have the right to complain to your{' '}
          <a
            href="https://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Member State data protection authority
          </a>{' '}
          or{' '}
          <a
            href="https://ico.org.uk/make-a-complaint/data-protection-complaints/data-protection-complaints/"
            target="_blank"
            rel="noopener noreferrer"
          >
            UK data protection authority
          </a>
          .
        </p>
        <p id="withdrawconsent">
          <strong>
            <u>Withdrawing your consent:</u>
          </strong>{' '}
          If we are relying on your consent to process your personal information, you have the right to withdraw your
          consent at any time by contacting us using the contact details provided in the section "HOW CAN YOU CONTACT
          US ABOUT THIS NOTICE?" below.
        </p>
        <p>
          <strong>
            <u>Opting out of marketing and promotional communications:</u>
          </strong>{' '}
          You can unsubscribe from our marketing and promotional communications at any time by clicking on the
          unsubscribe link in the emails that we send, or by contacting us using the details provided in the section{' '}
          <a href="#contact">HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</a> below. You will then be removed from the
          marketing lists. However, we may still communicate with you — for example, to send you service-related
          messages that are necessary for the administration and use of your account, to respond to service requests,
          or for other non-marketing purposes.
        </p>

        <h3>Account Information</h3>
        <p>
          If you would at any time like to review or change the information in your account or terminate your account,
          you can log in to your account settings and update your user account.
        </p>
        <p>
          Upon your request to terminate your account, we will deactivate or delete your account and information from
          our active databases. However, we may retain some information in our files to prevent fraud, troubleshoot
          problems, assist with any investigations, enforce our legal terms and/or comply with applicable legal
          requirements.
        </p>
        <p>
          If you have questions or comments about your privacy rights, you may email us at{' '}
          <a href="mailto:info@playduotrace.com">info@playduotrace.com</a>.
        </p>

        <h2 id="DNT">10. CONTROLS FOR DO-NOT-TRACK FEATURES</h2>
        <p>
          Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track ("DNT")
          feature or setting you can activate to signal your privacy preference not to have data about your online
          browsing activities monitored and collected. At this stage, no uniform technology standard for recognizing
          and implementing DNT signals has been finalized. As such, we do not currently respond to DNT browser signals
          or any other mechanism that automatically communicates your choice not to be tracked online. If a standard
          for online tracking is adopted that we must follow in the future, we will inform you about that practice in
          a revised version of this Privacy Notice.
        </p>
        <p>
          California law requires us to let you know how we respond to web browser DNT signals. Because there
          currently is not an industry or legal standard for recognizing or honoring DNT signals, we do not respond to
          them at this time.
        </p>
        <p>
          <strong>
            <u>Global Privacy Control:</u>
          </strong>{' '}
          We recognize and honor Global Privacy Control (GPC) signals. If you use a browser or extension that supports
          GPC, we will treat this as a valid request to opt out of the sale or sharing of your personal information
          for targeted advertising purposes under applicable state privacy laws, including the California Consumer
          Privacy Act (CCPA). When we detect a GPC signal from your browser, we will automatically apply your opt-out
          preference without requiring you to take any additional action. For more information about GPC and how to
          enable it, visit{' '}
          <a href="http://globalprivacycontrol.org" target="_blank" rel="noopener noreferrer">
            globalprivacycontrol.org
          </a>
          .
        </p>

        <h2 id="uslaws">11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?</h2>
        <p>
          <em>
            <strong>In Short:</strong> If you are a resident of California, Colorado, Connecticut, Delaware, Florida,
            Indiana, Iowa, Kentucky, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Rhode
            Island, Tennessee, Texas, Utah, or Virginia, you may have the right to request access to and receive
            details about the personal information we maintain about you and how we have processed it, correct
          inaccuracies, get a copy of, or delete your personal information. You may also have the right to withdraw
          your consent to our processing of your personal information. These rights may be limited in some
          circumstances by applicable law. More information is provided below.
          </em>
        </p>

        <h3>Categories of Personal Information We Collect</h3>
        <p>
          The table below shows the categories of personal information we have collected in the past twelve (12)
          months. The table includes illustrative examples of each category and does not reflect the personal
          information we collect from you. For a comprehensive inventory of all personal information we process,
          please refer to the section <a href="#infocollect">WHAT INFORMATION DO WE COLLECT?</a>
        </p>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Examples</th>
                <th>Collected</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A. Identifiers</td>
                <td>Contact details, such as real name, alias, postal address, telephone or mobile contact number, unique personal identifier, online identifier, Internet Protocol address, email address, and account name</td>
                <td>YES</td>
              </tr>
              <tr>
                <td>B. Personal information as defined in the California Customer Records statute</td>
                <td>Name, contact information, education, employment, employment history, and financial information</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>C. Protected classification characteristics under state or federal law</td>
                <td>Gender, age, date of birth, race and ethnicity, national origin, marital status, and other demographic data</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>D. Commercial information</td>
                <td>Transaction information, purchase history, financial details, and payment information</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>E. Biometric information</td>
                <td>Fingerprints and voiceprints</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>F. Internet or other similar network activity</td>
                <td>Browsing history, search history, online behavior, interest data, and interactions with our and other websites</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>G. Geolocation data</td>
                <td>Device location</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>H. Audio, electronic, sensory, or similar information</td>
                <td>Images and audio, video or call recordings created in connection with our business activities</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>I. Professional or employment-related information</td>
                <td>Business contact details, job title, work history, and professional qualifications</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>J. Education Information</td>
                <td>Student records and directory information</td>
                <td>NO</td>
              </tr>
              <tr>
                <td>K. Inferences drawn from collected personal information</td>
                <td>Inferences drawn from any of the collected personal information listed above to create a profile or summary about an individual's preferences and characteristics</td>
                <td>YES</td>
              </tr>
              <tr>
                <td>L. Sensitive personal Information</td>
                <td></td>
                <td>NO</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>We will use and retain the collected personal information as needed to provide the Services or for:</p>
        <ul>
          <li>Category A - As long as the user has an account with us</li>
          <li>Category K - As long as the user has an account with us</li>
        </ul>

        <h3>Sources of Personal Information</h3>
        <p>
          Learn more about the sources of personal information we collect in{' '}
          <a href="#infocollect">WHAT INFORMATION DO WE COLLECT?</a>
        </p>

        <h3>How We Use and Share Personal Information</h3>
        <p>
          Learn more about how we use your personal information in the section,{' '}
          <a href="#infouse">HOW DO WE PROCESS YOUR INFORMATION?</a>
        </p>
        <p>
          <strong>Will your information be shared with anyone else?</strong>
        </p>
        <p>
          We may disclose your personal information with our service providers pursuant to a written contract between
          us and each service provider. Learn more about how we disclose personal information in the section,{' '}
          <a href="#whoshare">WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</a>
        </p>
        <p>
          We may use your personal information for our own business purposes, such as for undertaking internal
          research for technological development and demonstration. This is not considered to be "selling" of your
          personal information.
        </p>
        <p>
          We have not disclosed, sold, or shared any personal information to third parties for a business or
          commercial purpose in the preceding twelve (12) months. We will not sell or share personal information in
          the future belonging to website visitors, users, and other consumers.
        </p>

        <h3>Your Rights</h3>
        <p>
          You have rights under certain US state data protection laws. However, these rights are not absolute, and in
          certain cases, we may decline your request as permitted by law. These rights include:
        </p>
        <ul>
          <li><strong>Right to know</strong> whether or not we are processing your personal data</li>
          <li><strong>Right to access</strong> your personal data</li>
          <li><strong>Right to correct</strong> inaccuracies in your personal data</li>
          <li><strong>Right to request</strong> the deletion of your personal data</li>
          <li><strong>Right to obtain a copy</strong> of the personal data you previously shared with us</li>
          <li><strong>Right to non-discrimination</strong> for exercising your rights</li>
          <li>
            <strong>Right to opt out</strong> of the processing of your personal data if it is used for targeted
            advertising (or sharing as defined under California's privacy law), the sale of personal data, or
            profiling in furtherance of decisions that produce legal or similarly significant effects ("profiling")
          </li>
        </ul>
        <p>Depending upon the state where you live, you may also have the following rights:</p>
        <ul>
          <li>Right to access the categories of personal data being processed (as permitted by applicable law, including the privacy law in Minnesota)</li>
          <li>Right to obtain a list of the categories of third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in California, Delaware, and Maryland)</li>
          <li>Right to obtain a list of specific third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in Minnesota and Oregon)</li>
          <li>Right to obtain a list of third parties to which we have sold personal data (as permitted by applicable law, including the privacy law in Connecticut)</li>
          <li>Right to review, understand, question, and depending on where you live, correct how personal data has been profiled (as permitted by applicable law, including the privacy law in Connecticut and Minnesota)</li>
          <li>Right to limit use and disclosure of sensitive personal data (as permitted by applicable law, including the privacy law in California)</li>
          <li>Right to opt out of the collection of sensitive data and personal data collected through the operation of a voice or facial recognition feature (as permitted by applicable law, including the privacy law in Florida)</li>
        </ul>

        <h3>How to Exercise Your Rights</h3>
        <p>
          To exercise these rights, you can contact us by submitting a{' '}
          <a
            href="https://app.termly.io/dsar/2d0fc678-51f0-4e71-9ebd-6b672167b4f5"
            target="_blank"
            rel="noopener noreferrer"
          >
            data subject access request
          </a>
          , by emailing us at{' '}
          <a href="mailto:info@playduotrace.com">info@playduotrace.com</a>, or by referring to the contact details at
          the bottom of this document.
        </p>
        <p>
          We will honor your opt-out preferences if you enact the{' '}
          <a href="https://globalprivacycontrol.org/" target="_blank" rel="noopener noreferrer">
            Global Privacy Control
          </a>{' '}
          (GPC) opt-out signal on your browser.
        </p>
        <p>
          Under certain US state data protection laws, you can designate an authorized agent to make a request on
          your behalf. We may deny a request from an authorized agent that does not submit proof that they have been
          validly authorized to act on your behalf in accordance with applicable laws.
        </p>

        <h3>Request Verification</h3>
        <p>
          Upon receiving your request, we will need to verify your identity to determine you are the same person about
          whom we have the information in our system. We will only use personal information provided in your request
          to verify your identity or authority to make the request. However, if we cannot verify your identity from
          the information already maintained by us, we may request that you provide additional information for the
          purposes of verifying your identity and for security or fraud-prevention purposes.
        </p>
        <p>
          If you submit the request through an authorized agent, we may need to collect additional information to
          verify your identity before processing your request and the agent will need to provide a written and signed
          permission from you to submit such request on your behalf.
        </p>

        <h3>Appeals</h3>
        <p>
          Under certain US state data protection laws, if we decline to take action regarding your request, you may
          appeal our decision by emailing us at{' '}
          <a href="mailto:info@playduotrace.com">info@playduotrace.com</a>. We will inform you in writing of any
          action taken or not taken in response to the appeal, including a written explanation of the reasons for the
          decisions. If your appeal is denied, you may submit a complaint to your state attorney general.
        </p>

        <h2 id="policyupdates">12. DO WE MAKE UPDATES TO THIS NOTICE?</h2>
        <p>
          <em>
            <strong>In Short:</strong> Yes, we will update this notice as necessary to stay compliant with relevant
            laws.
          </em>
        </p>
        <p>
          We may update this Privacy Notice from time to time. The updated version will be indicated by an updated
          "Revised" date at the top of this Privacy Notice. If we make material changes to this Privacy Notice, we may
          notify you either by prominently posting a notice of such changes or by directly sending you a notification.
          We encourage you to review this Privacy Notice frequently to be informed of how we are protecting your
          information.
        </p>

        <h2 id="contact">13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</h2>
        <p>
          If you have questions or comments about this notice, you may email us at{' '}
          <a href="mailto:info@playduotrace.com">info@playduotrace.com</a>.
        </p>

        <h2 id="request">14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?</h2>
        <p>
          You have the right to request access to the personal information we collect from you, details about how we
          have processed it, correct inaccuracies, or delete your personal information. You may also have the right to
          withdraw your consent to our processing of your personal information. These rights may be limited in some
          circumstances by applicable law. To request to review, update, or delete your personal information, please
          fill out and submit a{' '}
          <a
            href="https://app.termly.io/dsar/2d0fc678-51f0-4e71-9ebd-6b672167b4f5"
            target="_blank"
            rel="noopener noreferrer"
          >
            data subject access request
          </a>
          .
        </p>

      </div>
      </div>
    </div>
  );
}
