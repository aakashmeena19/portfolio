import Hero from "@/components/Hero";
import Header from "@/components/common/Header";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/common/Footer";
import Contact from "@/components/Contact";
// Chatbot UI will be enabled after the MCP and RAG integration is ready.
// import ChatbotIcon from "@/components/common/ChatbotIcon";

export default function Home() {
  return <>
    <Header />
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </main>
    <Footer />
    {/* <ChatbotIcon /> */}
  </>;
}
