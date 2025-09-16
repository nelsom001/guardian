"use client";
import { useState } from "react";
import styles from "./form.module.scss";
import sendMail from "../sendMail";
import { EMAIL, MailProp } from "../config";

export default function Form() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [scamType, setScamType] = useState("");
  const [amount, setAmount] = useState("");
  const [urgency, setUrgency] = useState("");
  const [details, setDetails] = useState("");
  async function submit() {
    setMessage("Please wait...");
    const data: MailProp = {
      data: [
        {
          htmlbody: `  <div class="content">
        <p>A new scam report has been submitted with the following details:</p>
        <div class="field">
            <strong>Name:</strong> <span>${name}</span>
        </div>
        <div class="field">
            <strong>Email:</strong> <span>${email}</span>
        </div>
        <div class="field">
            <strong>Telephone:</strong> <span>${tel}</span>
        </div>
        <div class="field">
            <strong>Scam Type:</strong> <span>${scamType}</span>
        </div>
        <div class="field">
            <strong>Amount Lost:</strong> <span>$${Number(
              amount
            ).toLocaleString("en-US")}</span>
        </div>
        <div class="field">
            <strong>Urgency:</strong> <span>${urgency}</span>
        </div>
        <div class="field">
            <strong>Details:</strong>
            ${details.split("\n").map((e) => `<p>${e}</p>`)}
           
        </div>
    </div>`,
          subject: `You have a new request from ${name}`,
          to: {
            email: EMAIL,
            name: "Admin",
          },
        },
      ],
    };
    try {
      await fetch("/api/mail", {
        method: "POST",

        body: JSON.stringify(data),
      });
      setMessage(
        "We have received your request, we will contact you winthin 24 hours"
      );
    } catch (error) {
      console.log(error);
      setMessage("Some error occured, please try again later.");
    }
    setTimeout(() => {
      location.reload();
    }, 2000);
  }
  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.title}>
          <h2>Case Report Form</h2>
          <p>{`Please provide as much detail as possible about your situation. All information is strictly confidential and secured with SSL encryption.`}</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <div>
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Phone Number</label>
            <input
              type="tel"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
            />
          </div>

          <div>
            <label>Type of Scam</label>
            <select
              value={scamType}
              onChange={(e) => setScamType(e.target.value)}
              required
            >
              <option value="">Select Scam Type</option>
              <option value="investment">Investment Scam</option>
              <option value="crypto">Cryptocurrency Scam</option>
              <option value="romance">Romance Scam</option>
              <option value="phishing">Phishing</option>
              <option value="identity">Identity Theft</option>
              <option value="ponzi">Ponzi Scheme</option>
              <option value="others">Other</option>
            </select>
          </div>

          <div>
            <label>Amount Lost (USD)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Urgency</label>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
              required
            >
              <option value="">Select Urgency</option>
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label>Details</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={5}
            />
          </div>
          <div className={styles.border}>
            <h3>{`Your Information is Protected`}</h3>
            <p>{`All data is encrypted with SSL security and handled according to our strict privacy policy. We never share your information with third parties without your consent.`}</p>
          </div>
          {message && <span className={styles.error}>{message}</span>}
          <button className="action">Submit your case for free review</button>
        </form>
      </div>
    </div>
  );
}
