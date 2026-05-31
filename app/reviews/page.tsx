import dynamic from "next/dynamic";

const ReviewsPageClient = dynamic(() => import("./ReviewsClient"), { ssr: false });

export default function Page() {
  return <ReviewsPageClient />;
}
