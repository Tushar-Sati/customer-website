import dynamic from "next/dynamic";

const HomePageClient = dynamic(() => import("./HomeClient"), { ssr: false });

export default function Page() {
  return <HomePageClient />;
}
