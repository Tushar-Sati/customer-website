import dynamic from "next/dynamic";

const AdminPageClient = dynamic(() => import("./AdminClient"), { ssr: false });

export default function Page() {
  return <AdminPageClient />;
}
