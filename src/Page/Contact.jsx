import { Helmet } from 'react-helmet-async';
import MailBox from '../Components/MailBox';

const Contact = () => {
  return (
    <div className="relative min-h-screen pb-20">
      <Helmet>
        <title>Contact &amp; Mail Box | Al Saef Ratul — MERN Stack Developer</title>
        <meta
          name="description"
          content="Get in touch with Md. Al Saef Ratul. Send an inquiry via the mail send box or connect on WhatsApp for freelance and full-stack web development."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact & Mail Box | Al Saef Ratul" />
        <meta
          property="og:description"
          content="Send a direct message or hire Md. Al Saef Ratul for your next web application project."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/contact" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact & Mail Box | Al Saef Ratul" />
        <meta
          name="twitter:description"
          content="Send a message or hire Md. Al Saef Ratul for your next web application project."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <div className="pt-6">
        <h1 className="visually-hidden">Contact Md. Al Saef Ratul</h1>
        <MailBox isStandalone />
      </div>
    </div>
  );
};

export default Contact;
