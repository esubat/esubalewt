import { Projects } from "@/components/projects";
import { Profile } from "@/components/profile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";



export default function Home() {
  return (
    <main className="flex min-h-screen justify-center items-start pt-10">
      <div className="w-full max-w-3xl flex flex-col items-center sm:items-start">
        <Profile />
        <Skills />

        <Tabs defaultValue="projects" className="py-4">
          <TabsList variant="line">
            <TabsTrigger value="projects">
              Projects
            </TabsTrigger>
            <TabsTrigger value="experience">
              Experience
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="overflow-y-auto">
            <Projects />
          </TabsContent>

          <TabsContent value="experience">
            <div className="w-full max-w-full">
              <Experience />
            </div>
          </TabsContent>
        </Tabs>

      </div >
    </main >
  );
}
