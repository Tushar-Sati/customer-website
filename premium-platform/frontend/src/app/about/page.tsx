import dynamic from "next/dynamic";

const AboutPageClient = dynamic(() => import("./AboutClient"), { ssr: false });

export default function Page() {
  return <AboutPageClient />;
}
