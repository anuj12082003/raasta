import Image from "next/image";
import Hero from "./_components/Hero";
import Popular_list from "./_components/Popular_list";

export default function Home() {
  return (
    <div>
      <Hero/>
      <Popular_list/>
    </div>
  );
}
