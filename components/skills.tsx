"use client"

import { technicalSkills } from "@/lib/data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const Skills = () => {
  return (
    <div className="w-full">
      <div className="py-4 pl-2">
        <h1 className="text-2xl font-bold">Technical Skills</h1>
      </div>

      <Tabs defaultValue={technicalSkills[0].key} className="w-full">
        <TabsList variant="line" className="flex-wrap h-auto">
          {technicalSkills.map((category) => (
            <TabsTrigger key={category.key} value={category.key}>
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {technicalSkills.map((category) => (
          <TabsContent key={category.key} value={category.key} className="pt-4">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {category.skills.map((skill) => {
                const Icon = skill.icon
                return (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className="flex flex-col items-center gap-2 rounded-lg border p-4 hover:border-gray-900 transition-colors"
                  >
                    <Icon size={32} />
                    <span className="text-xs text-center text-muted-foreground">
                      {skill.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
