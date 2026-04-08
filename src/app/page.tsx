"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Coffee } from "lucide-react";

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

  <div id="hero-section" data-section="hero-section">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Rivoli Cafe & Terrace"
      description="Relax. Eat. Enjoy. Experience premium flavors in the heart of Baku."
      buttons={[
        {
          text: "View Menu",
          href: "/menu",
        },
        {
          text: "Visit Us",
          href: "/contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/glowing-christmas-tree-illuminates-rustic-cottage-porch-generated-by-ai_188544-44265.jpg",
          imageAlt: "Cafe Terrace",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dining-sitting-furniture-set-cafe-restaurant-with-light-colors-big-windows_114579-1522.jpg",
          imageAlt: "Cafe Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-dessert-cup-black-tea_140725-3381.jpg",
          imageAlt: "Gourmet Coffee",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/miami-bayside-marketplace_23-2151599526.jpg",
          imageAlt: "Evening Glow",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tart-with-profiteroles-top-with-whipped-cream_114579-85592.jpg",
          imageAlt: "Dessert Plate",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-with-circle-chair_1339-5464.jpg",
          imageAlt: "Seating Area",
        },
      ]}
    />
  </div>

  <div id="about-intro" data-section="about-intro">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Our Story"
      title="A Sanctuary in Baku"
      description="Welcome to Rivoli Cafe & Terrace, where modern aesthetics meet traditional hospitality. Located at Kovkab Safaraliyeva St 28, we offer a cozy retreat for food lovers and friends alike."
      subdescription="Whether it's a quiet morning coffee or a vibrant evening terrace dinner, we promise an unforgettable culinary experience."
      imageSrc="http://img.b2bpic.net/free-photo/street_1296-535.jpg?_wi=1"
      mediaAnimation="slide-up"
      icon={Coffee}
    />
  </div>

  <div id="reviews-section" data-section="reviews-section">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Very good cafe with normal prices, pizza and Caesar salad were delicious. The atmosphere on the terrace is simply unmatched in Baku."
      rating={5}
      author="Elmir H."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-woman-holding-coffee-cup_23-2149462180.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-with-delicious-cocktail_23-2150166188.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-fashionable-boy-drinking-within-frame_23-2148184625.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-confident-asian-woman-sitting-cafe-smartphone-coffee-table-businesswoman-smili_1258-126156.jpg",
          alt: "Customer 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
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
