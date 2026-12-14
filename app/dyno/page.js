import PageHero from "@/components/PageHero";
import DynoLab from "@/components/DynoLab";
export const metadata = { title: "Dyno Results | CPI" };
export default function Dyno() {
  return (
    <main>
      <PageHero tag="Proof" title="Dyno results."><p>Stock versus CPI tuned, with power, torque and gains at every rev. Explore a car below.</p></PageHero>
      <section><div className="wrap"><DynoLab /></div></section>
    </main>
  );
}
