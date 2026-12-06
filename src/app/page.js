import Contact from "@/HomeComps/Contact";
import Education from "@/HomeComps/Education";
import HomeTop from "@/HomeComps/HomeTop";
import Work from "@/HomeComps/Work";

export default function Home() {
  return (
    <main>
<HomeTop />
      {/* <Hero /> */}
      <Work />
      <Education />
      <Contact />
    </main>
  );
}
