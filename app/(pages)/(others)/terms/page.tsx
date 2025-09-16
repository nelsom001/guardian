import styles from "../style.module.scss";
export default function Page() {
  const texts: { title: string; text: string }[] = [
    {
      title: "Introduction",
      text: "These Terms and Conditions govern your use of the Guardian Global Asset Recovery website and services. By accessing our site or engaging our services, you agree to comply with these terms. If you do not agree, please discontinue use immediately.",
    },
    {
      title: "Use of Services",
      text: "Our services are intended solely for individuals and organisations seeking assistance with asset recovery. You agree not to misuse the website or use our services for unlawful purposes.",
    },
    {
      title: "Eligibility",
      text: "By using our services, you confirm that you are at least 18 years old or have legal authority to act on behalf of an organisation. You also warrant that the information you provide is accurate and truthful.",
    },
    {
      title: "Client Responsibilities",
      text: "Clients are responsible for providing complete and accurate details about their case. Failure to disclose relevant information may impact the outcome of our services.",
    },
    {
      title: "No Guarantee of Outcome",
      text: "While Guardian Global Asset Recovery is committed to pursuing every case with diligence, we do not guarantee the successful recovery of assets in every instance.",
    },
    {
      title: "Intellectual Property",
      text: "All content on this website, including text, graphics, and logos, is the property of Guardian Global Asset Recovery and may not be copied, distributed, or used without prior written consent.",
    },
    {
      title: "Limitation of Liability",
      text: "Guardian Global Asset Recovery shall not be held liable for indirect, incidental, or consequential damages arising from the use of our website or services. Our liability is limited to the maximum extent permitted by law.",
    },
    {
      title: "Privacy",
      text: "Your use of our services is also governed by our Privacy Policy, which outlines how we collect, use, and protect your personal data.",
    },
    {
      title: "Changes to Terms",
      text: "We may update these Terms and Conditions from time to time. Continued use of our website or services after changes are posted constitutes acceptance of the updated terms.",
    },
    {
      title: "Governing Law",
      text: "These Terms and Conditions are governed by and construed in accordance with applicable laws. Any disputes shall be subject to the exclusive jurisdiction of the relevant courts.",
    },
    {
      title: "Contact Us",
      text: "For questions regarding these Terms and Conditions, please contact us through our Contact page.",
    },
  ];

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <h1>Terms and Conditions</h1>
        <h2>Last Updated: September 2022</h2>

        {texts.map((e, i) => (
          <div key={i}>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
