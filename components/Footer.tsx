import { ArrowUp } from "lucide-react";
import type { Language } from "@/constants/i18n";
import { DESIGN_COPY } from "@/constants/design-copy";

export const Footer = ({ language = "pt" }: { language?: Language }) => (
  <footer className="site-footer">
    <small>© {new Date().getFullYear()} Gustavo Gouveia</small>
    <a className="back-top" href="#home">
      {DESIGN_COPY[language].backTop}
      <ArrowUp size={16} />
    </a>
  </footer>
);
