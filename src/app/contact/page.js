import { SectionHeader } from "@/components/SectionHeader";
import { ContactSection } from "@/components/ContactSection";

export const metadata = {
  title: "Contact",
  description: "Reach out for collaborations, feedback, or a friendly hello.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <SectionHeader
        title="Let’s talk"
        description="Share a little context and I will respond when I can. No forms—just email and GitHub for now."
      />
      <ContactSection headingId="contact-page-heading" />
    </div>
  );
}
