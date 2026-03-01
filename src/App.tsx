/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Courts from "./components/Courts";
import Location from "./components/Location";
import Social from "./components/Social";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courts />
        <Location />
        <Social />
      </main>
      <Footer />
    </div>
  );
}
