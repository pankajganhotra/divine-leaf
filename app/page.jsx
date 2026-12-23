import Landing from "@/components/Landing";
import { razorpayConfigured } from "@/lib/razorpay";
import { hasDatabase } from "@/lib/db";

export default function Page() {
  return <Landing canPayOnline={razorpayConfigured() && hasDatabase()} />;
}
