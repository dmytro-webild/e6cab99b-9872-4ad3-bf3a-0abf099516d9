import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="deep" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Complete Air Systems"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Why Us",
              href: "#about"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Reviews",
              href: "#customers"
            },
            {
              name: "Contact",
              href: "#contact-dark-form-card"
            }
          ]}
          cta={{
            text: "Call (08) 9204 4511",
            href: "tel:0892044511"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="deep" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Complete Air Systems"
          wordmark="Complete Air Systems"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Why Choose Us",
                  href: "#about"
                },
                {
                  text: "How It Works",
                  href: "#process"
                },
                {
                  text: "Customer Reviews",
                  href: "#customers"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Split System Installation",
                  href: "#services"
                },
                {
                  text: "Ducted Air Conditioning",
                  href: "#services"
                },
                {
                  text: "Evaporative Servicing",
                  href: "#services"
                },
                {
                  text: "Electrical & Wiring",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact Us",
              links: [
                {
                  text: "(08) 9204 4511",
                  href: "tel:0892044511"
                },
                {
                  text: "info@completeairsystems.com.au",
                  href: "mailto:info@completeairsystems.com.au"
                },
                {
                  text: "1/5 Bessemer Way, Wangara WA 6065",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Request a Free Quote",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Hours & Info",
              links: [
                {
                  text: "Mon–Fri: 7:00am–5:00pm",
                  href: "#"
                },
                {
                  text: "Perth Metro & Northern Suburbs",
                  href: "#"
                },
                {
                  text: "4.8★ Rating (170+ Reviews)",
                  href: "#customers"
                }
              ]
            }
          ]}
          copyright="© 2026 Complete Air Systems. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
