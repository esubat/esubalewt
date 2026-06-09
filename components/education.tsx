"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { education } from "@/lib/data"

export const Education = () => {
  return (
    <div>
      <div className="py-4 pl-2">
        <h1 className="text-2xl font-bold">Education</h1>
      </div>
    <div className="relative space-y-6 pl-10">

      <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-300" />
      {education.map((item, index) => (
        <div key={index} className="relative">
          <div className="absolute left-[-1.625rem] top-6 h-3 w-3 rounded-full bg-gray-400 ring-4 ring-white" />
          <Card className="border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                {item.degree} in {item.field}
              </CardTitle>
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                <p className="text-lg text-gray-700">{item.institution}</p>
                <div className="flex gap-4 text-sm text-gray-500 flex-wrap">
                  <p>{item.duration}</p>
                  <p>{item.location}</p>
                </div>
              </div>
            </CardHeader>

            {item.description.length > 0 && (
              <CardContent className="mt-2 text-gray-700 w-full">
                {item.description.map((line, i) => (
                  <p key={i} className="mb-1 text-sm sm:text-base flex items-start gap-2">
                    <span className="font-bold text-gray-500">•</span>
                    <span>{line}</span>
                  </p>
                ))}
              </CardContent>
            )}
          </Card>
        </div>
      ))}
    </div>
    </div>
  )
}
