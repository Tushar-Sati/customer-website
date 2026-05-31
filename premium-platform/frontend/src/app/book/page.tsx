import dynamic from "next/dynamic";

const BookPageClient = dynamic(() => import("./BookClient"), { ssr: false });

export default function Page() {
  return <BookPageClient />;
}
