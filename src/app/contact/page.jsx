import ContactUsPage from "@/components/ContactUsPage";
import { withIndexableMetadata } from "@/lib/seo";

export const metadata = withIndexableMetadata({
  title: "Contact | Enviroon",
  description: "Contact Enviroon for partnerships, support, and eco coupon program questions.",
  alternates: {
    canonical: "/contact",
  },
});

export default function ContactPage(){
    return(
        <>
            <ContactUsPage/>
        </>
    )
}