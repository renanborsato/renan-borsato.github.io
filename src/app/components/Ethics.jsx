import SectionHeading from "./SectionHeading";
import ScriptureText from "./ScriptureText";

export default function Ethics() {
  return (
    <section
      id="ethics"
      aria-labelledby="ethics-title"
      tabIndex={-1}
      className="section"
    >
      <SectionHeading number="05" title="Ethics">
        <span id="ethics-title">Accountability when something goes wrong.</span>
      </SectionHeading>
      <article className="prose essay">
        <p>
          This case helps me consider how honesty, privacy, and accountability
          should guide my response to a security incident.
        </p>
        <nav className="essay-navigation" aria-label="Ethics topics">
          <ul>
            <li>
              <a href="#uber-dilemma">The dilemma</a>
            </li>
            <li>
              <a href="#ethical-response">My proposed response</a>
            </li>
            <li>
              <a href="#ethics-professional-lessons">
                Lessons for my future work
              </a>
            </li>
            <li>
              <a href="#ethics-week-five">Week 5 reflection</a>
            </li>
          </ul>
        </nav>
        <h3 id="uber-dilemma" tabIndex={-1}>
          Uber’s 2016 data breach
        </h3>
        <p>
          The Uber data breach illustrates a conflict between protecting an
          organization’s reputation and being accountable to people whose
          information has been exposed. According to the{" "}
          <a href="#ref-doj">U.S. Department of Justice (2022)</a>, attackers
          stole records associated with approximately 57 million Uber users and
          600,000 driver’s license numbers.
        </p>
        <p>
          Uber paid the attackers $100,000 in
          December 2016, and nondisclosure agreements falsely stated that no
          data had been taken or stored. The breach was disclosed publicly and
          to the Federal Trade Commission in November 2017.
        </p>
        <p>
          The{" "}
          <a href="#ref-ftc">Federal Trade Commission (2018, paras. 24–27)</a>{" "}
          described the access key exposed in a private GitHub repository and
          reported that the attackers used previously compromised passwords to
          reach it. Uber routed the payment through its bug bounty
          administrator, even though the attackers had stolen personal
          information rather than responsibly reported a vulnerability.
        </p>
        <p>
          The ethical concern is how the organization handled the incident after
          discovering it. A company entrusted with personal information has a
          responsibility to respond honestly and consider the people affected.
          Treating a serious intrusion as a routine bug bounty matter obscures
          the harm and misrepresents what happened.
        </p>
        <p>
          Concealment can prevent
          affected people from evaluating their exposure and undermines the
          trust needed between a company, its users, and those responsible for
          oversight. The DOJ’s account documents a deliberate effort to keep the
          breach from the FTC during an existing investigation{" "}
          <a href="#ref-doj">(U.S. Department of Justice, 2022)</a>.
        </p>
        <h4>Essential ethical principles</h4>
        <p>
          I would apply four principles to the response.
        </p>
        <ul className="bullet-list">
          <li><strong>Honesty.</strong> Give an accurate account of the breach.</li>
          <li><strong>Responsibility.</strong> Contain the harm and accept oversight.</li>
          <li><strong>Privacy.</strong> Protect exposed information and limit further disclosure.</li>
          <li><strong>Fairness.</strong> Consider the risks faced by the people whose information was stolen.</li>
        </ul>
        <h4 id="ethical-response" tabIndex={-1}>An alternative response</h4>
        <p>
          I would treat the incident as a security breach and organize a
          documented response instead of disguising the payment as a routine bug
          bounty. My proposed approach would be:
        </p>
        <ol className="ethical-response">
          <li>
            <strong>Contain the exposure and preserve evidence.</strong> Bring
            in the security response team, revoke the exposed access
            credentials, restrict unauthorized access, and preserve relevant
            logs and communications. Keep a record of what is known, what
            remains uncertain, and each response decision.
          </li>
          <li>
            <strong>Escalate honestly and establish accountability.</strong>{" "}
            Inform the appropriate company leadership, security, and legal teams
            using an accurate incident record. Coordinate truthful reporting to
            the appropriate authorities, including the FTC in the context of its
            existing investigation. Do not use misleading agreements or labels
            to conceal the theft.
          </li>
          <li>
            <strong>Communicate with affected people.</strong> Work with the
            response team to provide timely, accurate notices explaining the
            information involved, the company’s response, and practical
            protective steps relevant to the exposure. Clearly distinguish
            confirmed facts from uncertainty and provide a support channel and
            follow-up updates.
          </li>
          <li>
            <strong>Correct the weaknesses and review the response.</strong>{" "}
            Review how credentials and data access were managed, strengthen
            access controls and monitoring, and verify the changes. Assign
            owners to corrective actions and document lessons learned so the
            response leads to lasting improvements.
          </li>
        </ol>
        <h4>Why this alternative would be better</h4>
        <ul className="bullet-list">
          <li>
            <strong>Users and drivers:</strong> Accurate notice would allow
            affected people to assess their exposure, seek support, and take
            relevant protective action. Containment and better access controls
            could reduce further harm, although notice would not undo the theft.
          </li>
          <li>
            <strong>Employees:</strong> A clear escalation process and incident
            record would give staff a responsible way to raise concerns and
            coordinate their work. It would reduce pressure to misrepresent the
            incident or participate in a cover-up, while keeping responsibility
            for decisions visible.
          </li>
          <li>
            <strong>The company:</strong> An honest response would create a
            stronger basis for rebuilding trust and correcting weaknesses. It
            could reduce additional harm caused by concealment and improve
            future incident handling, even though disclosure could bring costs,
            criticism, and scrutiny. It would not guarantee immunity from
            consequences.
          </li>
          <li>
            <strong>Investigators and oversight bodies:</strong> Preserved
            evidence, accurate timelines, and truthful cooperation would support
            an informed investigation. Avoiding misleading accounts would make
            it easier to establish what happened and assess the adequacy of the
            response.
          </li>
        </ul>
        <p>
          The main tradeoff is that transparency can expose the organization to
          immediate reputational and financial pressure. I believe accepting
          that scrutiny is more ethical than withholding information people
          need. Communication should also protect privacy by sharing useful
          facts without publishing sensitive records or details that could
          enable further attacks. These are expected benefits of my proposed
          response, not outcomes demonstrated by the historical case.
        </p>
        <h4 id="ethics-professional-lessons" tabIndex={-1}>What I would carry into my work</h4>
        <p>
          My assessment is that professional integrity requires accurate
          incident documentation and communication through the appropriate
          security, leadership, and legal channels. A developer may not control
          public disclosure, but can report concerns promptly, preserve relevant
          information, and avoid misleading descriptions. Organizational
          pressure does not remove the responsibility to be truthful.
        </p>
        <p>
          This case connects directly to my principle of humility and integrity.{" "}
          <ScriptureText>
            Proverbs 11:3 teaches that integrity should guide decisions, and
            Articles of Faith 1:13 emphasizes honesty.
          </ScriptureText>{" "}
          I want to apply those commitments by acknowledging problems and
          helping resolve them responsibly. The lesson I take from this case is
          that technical competence must include accountability for how security
          problems are handled and how affected people are treated.
        </p>
        <h4 id="ethics-week-five" tabIndex={-1}>
          Week 5 reflection: integrity under pressure
        </h4>
        <p>
          Studying this dilemma helps me recognize that ethical challenges in
          technology can arise after a technical failure, when people decide how
          to describe it and whose interests to protect. I believe the
          responsibility to affected users should guide the response, even when
          honesty creates uncomfortable consequences.
        </p>
        <ul className="bullet-list">
          <li><strong>Report concerns.</strong> Use the appropriate channels and document what I know accurately.</li>
          <li><strong>Ask for guidance.</strong> Raise questions when a request appears misleading.</li>
          <li><strong>Seek further review.</strong> If pressured to minimize a problem, explain the concern and use the organization’s established escalation process.</li>
        </ul>
        <p>
          This exercise connects my faith with professional
          responsibility: integrity requires truthful action when the outcome is
          uncertain, and care for others requires considering the people who
          depend on the systems I help build.
        </p>
      </article>
    </section>
  );
}
