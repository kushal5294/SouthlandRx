import { Helmet } from "react-helmet-async";
import { AboutUsComp } from "../components/sections/AboutUs";
import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { NowOpen } from "../components/elements/NowOpen";

export const Home = () => {
  return (
    <>
      <Helmet>
        <title>Southland Pharmacy</title>
        <meta
          name="description"
          content="Your friendly neighborhood pharmacy in Taylor, Michigan, offering prescription refills, delivery, and personalized health services."
        />
      </Helmet>
      <NowOpen />
      <Hero />
      <div className="h-16" />

      <Services />
      <div className="h-16" />

      <AboutUsComp />
      <div className="h-16" />
    </>
  );
};
