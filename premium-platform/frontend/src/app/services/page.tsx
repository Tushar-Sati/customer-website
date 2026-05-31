import dynamic from "next/dynamic";

const ServicesPageClient = dynamic(() => import("./ServicesClient"), { ssr: false });

export default function Page() {
  return <ServicesPageClient />;
}
