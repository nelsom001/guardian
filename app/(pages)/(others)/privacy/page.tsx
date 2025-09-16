import styles from "../style.module.scss";
export default function Page() {
  const texts: { title: string; text: string }[] = [
    {
      title: "Introduction",
      text: "Guardian Global Asset Recovery respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data when you interact with our website and services.",
    },
    {
      title: "Information We Collect",
      text: "We may collect personal details such as your name, email address, phone number, and information related to your case when you complete forms or contact us. Non-identifiable information, such as browser type or device information, may also be collected to improve our website experience.",
    },
    {
      title: "How We Use Your Information",
      text: "The information we collect is used to evaluate and process your requests, provide our recovery services, communicate with you, and enhance our website. We may also use the data for compliance, fraud prevention, and security purposes.",
    },
    {
      title: "Data Sharing",
      text: "We do not sell, rent, or trade your personal information. Data may only be shared with trusted partners or legal authorities when necessary to deliver our services, comply with the law, or protect our rights and the rights of our clients.",
    },
    {
      title: "Data Security",
      text: "We employ strict technical, administrative, and physical safeguards to protect your personal information against unauthorised access, disclosure, alteration, or destruction. While we strive to secure your data, no system is completely foolproof.",
    },
    {
      title: "Your Rights",
      text: "You have the right to access, update, or request the deletion of your personal information. If you wish to exercise these rights, please contact us directly. We will respond in line with applicable data protection regulations.",
    },
    {
      title: "Policy Updates",
      text: "Guardian Global Asset Recovery may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We encourage you to review this page periodically for the latest information.",
    },
    {
      title: "Contact Us",
      text: "If you have any questions about this Privacy Policy or how we handle your data, please reach out through our Contact page.",
    },
  ];

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <h1>Privacy Policy</h1>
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
