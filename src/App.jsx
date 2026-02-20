import React from "react"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import Hero from "./Components/Hero"
import AboutUsSection from "./Components/AboutUsSection"
import ActivityCenter from "./Components/ActivityCenter"
import ClubMembers from "./Components/ClubMembers"
import ContactSection from "./Components/ContactSection"

function App() {
  return (
    <div className="flex flex-col">
      <Header />

      {/* Sections with IDs matching the Header */}
      <section id="Hero"><Hero /></section>
      <section id="AboutUs"><AboutUsSection /></section>
      <section id="ActivityCenter"><ActivityCenter /></section>
      <section id="ClubMembers"><ClubMembers /></section>
      <section id="Contact"><ContactSection /></section>

      <Footer />
    </div>
  )
}

export default App
