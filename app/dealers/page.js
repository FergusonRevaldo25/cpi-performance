import DealerList from "@/components/DealerList";
import PageHero from "@/components/PageHero";
export const metadata = { title: "Dealers | CPI" };
export default function Dealers() {
  return (
    <main>
      <PageHero tag="Dealer network" title="Find your nearest CPI dealer.">
        <p>Not sure? Contact CPI HQ directly: 📞 084 501 4334 · 📧 info@cpituned.co.za</p>
      </PageHero>
      <section><div className="wrap"><DealerList /></div></section>
    </main>
  );
}
