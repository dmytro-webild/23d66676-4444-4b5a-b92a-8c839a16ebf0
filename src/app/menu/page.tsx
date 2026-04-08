"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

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

  <div id="main-menu" data-section="main-menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "m1",
          brand: "Breakfast",
          name: "Rivoli Morning Plate",
          price: "12 AZN",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-appetizing-sandwich-bread-with-mashed-avocado-served-plate_1220-6913.jpg",
        },
        {
          id: "m2",
          brand: "Sandwiches",
          name: "Club Rivoli",
          price: "10 AZN",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/isolated-shot-white-plate-with-two-part-sandwich-perfect-food-blog-menu-usage_181624-7420.jpg",
        },
        {
          id: "m3",
          brand: "Salads",
          name: "Caesar Royal",
          price: "14 AZN",
          rating: 5,
          reviewCount: "22",
          imageSrc: "http://img.b2bpic.net/free-photo/foie-gras-with-vegetable-salad_1203-9258.jpg",
        },
        {
          id: "m4",
          brand: "Desserts",
          name: "Velvet Chocolate Cake",
          price: "8 AZN",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-cookies-with-cream-dogwoods-grey_140725-29962.jpg",
        },
        {
          id: "m5",
          brand: "Drinks",
          name: "Artisan Latte",
          price: "6 AZN",
          rating: 5,
          reviewCount: "30",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-preparing-drink-with-milk_23-2148865605.jpg",
        },
        {
          id: "m6",
          brand: "Appetizers",
          name: "Cheese & Charcuterie Board",
          price: "22 AZN",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/various-cheese-cheese-plate-light-table-with-different-nuts-fruits_114579-5376.jpg",
        },
      ]}
      title="Gourmet Selections"
      description="Indulge in our curated menu of breakfast delights, fresh sandwiches, and decadent desserts."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      title="Frequently Asked Questions"
      description="Have questions about our menu or reservations?"
      faqs={[
        {
          id: "1",
          title: "Do you accept reservations?",
          content: "Yes, we recommend booking in advance, especially for weekend evenings.",
        },
        {
          id: "2",
          title: "Are you open 24/7?",
          content: "Yes, Rivoli is open around the clock for your convenience.",
        },
        {
          id: "3",
          title: "Is there outdoor seating?",
          content: "Yes, our terrace is one of the most popular spots in Baku.",
        },
        {
          id: "4",
          title: "Do you offer vegan options?",
          content: "We have several vegan and vegetarian dishes clearly marked on our menu.",
        },
        {
          id: "5",
          title: "Is Wi-Fi available?",
          content: "Complimentary high-speed Wi-Fi is available for all our guests.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/street_1296-535.jpg?_wi=2"
      mediaAnimation="slide-up"
      faqsAnimation="slide-up"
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
