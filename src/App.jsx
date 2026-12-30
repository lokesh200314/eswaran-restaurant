import { useCallback, useState } from "react";
import { useCart, useOpenStatus, useScrollFx } from "./hooks";
import Intro, { shouldPlayIntro } from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import MealsLeaf from "./components/MealsLeaf";
import CoffeeBand from "./components/CoffeeBand";
import About from "./components/About";
import Contact from "./components/Contact";
import CartBar from "./components/CartBar";

export default function App() {
  const { cart, add, clear } = useCart();
  const status = useOpenStatus();
  const [intro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!intro);
  const onOpen = useCallback(() => setReady(true), []);
  useScrollFx();

  return (
    <>
      {intro && <Intro onOpen={onOpen} />}
      <Navbar status={status} />
      <Hero status={status} ready={ready} />
      <main>
        <Menu cart={cart} add={add} />
        <MealsLeaf qty={cart[1] || 0} add={add} />
        <CoffeeBand cart={cart} add={add} />
        <About />
      </main>
      <Contact status={status} />
      <CartBar cart={cart} clear={clear} />
    </>
  );
}
