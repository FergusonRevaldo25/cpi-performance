"use client";
import PageHero from "@/components/PageHero";
import SocialLinks from "@/components/SocialLinks";
export default function Contact() {
  const send = (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    window.location.href = `mailto:info@cpituned.co.za?subject=${encodeURIComponent("Website enquiry from " + f.get("n"))}&body=${encodeURIComponent(f.get("m") + "\n\n" + f.get("n") + "\n" + f.get("p") + "\n" + f.get("e"))}`;
  };
  return (
    <main>
      <PageHero tag="Contact us" title="Get in touch.">
        <p>Have a question or a new project? We'll get back to you within 24 business hours.</p>
        <SocialLinks />
      </PageHero>
      <section><div className="wrap">
        <form onSubmit={send} style={{ marginTop: 0 }}>
          <label>Name *<input name="n" required placeholder="John Smith" /></label>
          <label>Email *<input name="e" type="email" required placeholder="JohnSmith@CPITuned.co.za" /></label>
          <label>Phone *<input name="p" type="tel" required placeholder="023 890 8909" /></label>
          <label>Message *<textarea name="m" rows="5" required placeholder="Ask us!" /></label>
          <button className="btn" type="submit">Send message <b>→</b></button>
        </form>
      </div></section>
    </main>
  );
}
