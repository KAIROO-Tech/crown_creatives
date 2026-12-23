import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/content/site";

// Plain link in place of the old third-party chat widget script.
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      className="fixed bottom-4 left-4 z-30 flex items-center gap-2 rounded-full bg-[#4dc247] px-4 py-2 text-white shadow-lg sm:bottom-8 sm:left-8"
    >
      <WhatsAppIcon className="text-2xl" />
      Whatsapp
    </a>
  );
}
