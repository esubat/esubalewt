import { Projects } from "@/components/projects";
import { Profile } from "@/components/profile";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Testimonial } from "@/components/testimonial";
import { Copyright } from "@/components/copyright";



export default function Home() {
  return (
    <main className="flex min-h-screen justify-center items-center pt-16 px-4">
      <div className="w-full max-w-5xl mx-auto flex flex-col">
        <Profile />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Testimonial />
        <Copyright />
      </div >
    </main >
  );
}
