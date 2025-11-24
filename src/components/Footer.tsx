import { personalInfo } from "@/data/portfolioData";

export const Footer = () => {
  return (
    <footer className="bg-muted/30 py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          {/* <p className="text-sm text-muted-foreground mt-2">
            Built with React, TypeScript, Tailwind CSS & Framer Motion
          </p> */}
        </div>
      </div>
    </footer>
  );
};
