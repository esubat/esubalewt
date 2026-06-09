import { Projects } from "@/components/projects";
import { Profile } from "@/components/profile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Testimonial } from "@/components/testimonial";



export default function Home() {
  return (
    <main className="flex min-h-screen justify-center items-start pt-10">
      <div className="w-full max-w-3xl flex flex-col items-center sm:items-start">
        <Profile />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Testimonial />
      </div >
    </main >
  );
}
