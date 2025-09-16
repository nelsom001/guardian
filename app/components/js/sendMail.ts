import { COMPANYNAME, EMAIL, MailProp } from "./config";

const url = "https://api.zeptomail.com/v1.1/email";

export const sendMail = async (details: MailProp) => {
  const sender: { name: string; email: string } = {
    name: COMPANYNAME,
    email: "no-reply@amber-trade.com",
  };
  try {
    const { data } = details;

    const token = `Zoho-enczapikey wSsVR60j80GiC614yjSlJ+c5ylxdBlz2HER42APzuCeuG6vDp8doxkDIUVWiHvZNFTNrHGAVprp6mksJ1jYG2Yt7ylFWDyiF9mqRe1U4J3x17qnvhDzPWW5ekRSNLIsPwwtikmZkE8gg+g==`;

    for (let i = 0; i < data.length; i++) {
      const { htmlbody, subject, to } = data[i];
      const message = `
  <div style="background-color:#f9fafb;color:#1a1a1a; font-family: Open Sans, sans-serif ">
  <div style="padding: 24px; background:#fff;color:#1a1a1a;font-size:0.9rem">
  <h3>${subject}</h3>
     <p>Hello ${to.name[0].toUpperCase()}${to.name
        .substring(1)
        .toLowerCase()},</p>
    ${htmlbody}
    </div>
     <div style="padding: 12px 80px; background:#f4f5f7;color:#000000;font-size:0.8rem; text-align:center">
     <p>For support and assistance please contact us at ${EMAIL}</p>
    <p> &copy; ${COMPANYNAME}</p>
    </div>
    </div>
 `;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          to: [
            {
              email_address: {
                address: to.email,
                name: to.name,
              },
            },
          ],
          subject,
          htmlbody: message,
          from: {
            address: sender.email,
            name: sender.name,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    }

    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};

export default sendMail;
