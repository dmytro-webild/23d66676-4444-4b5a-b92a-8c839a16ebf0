"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumSizeLargeTitles"
        background="aurora"
        cardStyle="glass-elevated"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Rivoli Cafe"
    />
  </div>

  <div id="contact-section" data-section="contact-section">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Open 24/7 in Baku"
      description="Kovkab Safaraliyeva St 28, Baku, Azerbaijan. Call us at +994 50 600 32 00 or follow us on Instagram @rivolicafebaku"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Send a Message"
      title="Let's Stay in Touch"
      description="Fill out the form below and our team will get back to you regarding your inquiries, event bookings, or feedback."
      imageSrc="http://img.b2bpic.net/free-photo/street_1296-535.jpg?_wi=5"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer-section" data-section="footer-section">
      <FooterBaseCard
      logoText="Rivoli Cafe"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Menu",
              href: "/menu",
            },
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/rivolicafebaku",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Rivoli Cafe and Terrace, Baku. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
