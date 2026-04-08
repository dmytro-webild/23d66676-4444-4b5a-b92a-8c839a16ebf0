"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Utensils } from "lucide-react";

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

  <div id="about-detail" data-section="about-detail">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Philosophy"
      title="More Than Just Food"
      description="Rivoli Cafe was founded on a simple premise: quality and community. We take pride in sourcing the freshest ingredients for our dishes and creating a warm, inviting space where every visitor feels like family."
      subdescription="Join us on our terrace, the perfect spot for catching up with friends, business meetings, or a solitary moment of reflection in Baku."
      imageSrc="http://img.b2bpic.net/free-photo/street_1296-535.jpg?_wi=3"
      mediaAnimation="slide-up"
      icon={Utensils}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Our Journey in Numbers"
      description="We are proud of the growth and community we have built over the years."
      imageSrc="http://img.b2bpic.net/free-photo/street_1296-535.jpg?_wi=4"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
      metrics={[
        {
          value: "100+",
          title: "Happy Guests Daily",
        },
        {
          value: "50+",
          title: "Menu Items",
        },
        {
          value: "24/7",
          title: "Always Open",
        },
        {
          value: "10",
          title: "Years of Experience",
        },
        {
          value: "5*",
          title: "Avg. Rating",
        },
      ]}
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
