import Script from "next/script";
import Landing from "@/components/Landing";

export default function Page() {
  return (
    <>
      <Landing />
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />
    </>
  );
}
