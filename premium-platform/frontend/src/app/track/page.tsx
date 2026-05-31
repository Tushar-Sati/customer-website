import dynamic from "next/dynamic";

const TrackPageClient = dynamic(() => import("./TrackClient"), { ssr: false });

export default function Page() {
  return <TrackPageClient />;
}
