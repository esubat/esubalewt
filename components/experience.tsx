"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { experience } from "@/lib/data"


export const Experience = () => {
  return (
    <div className="space-y-6">
      <div className="py-4 pl-2">
        <h1 className="text-2xl font-bold">Experience</h1>
      </div>
      {experience.map((exp, index) => (
        <Card key={index} className="border rounded-lg">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">{exp.role}</CardTitle>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
              <p className="text-lg text-gray-700">{exp.company}</p>
              <div className="flex gap-4 text-sm text-gray-500 flex-wrap">
                <p>{exp.duration}</p>
                <p>{exp.location}</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="mt-2 text-gray-700 w-full">
            {exp.description.map((line, i) => (
              <p key={i} className="mb-1 text-sm sm:text-base flex items-start gap-2">
                <span className="font-bold text-gray-500">•</span>
                <span>{line}</span>
              </p>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}