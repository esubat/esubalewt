import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { projects } from "../lib/data"
import Link from "next/link"
import { FaCode } from "react-icons/fa"
import { FiExternalLink } from "react-icons/fi"





export const Projects = () => {


  return (
    <>
      <div className="py-4 pl-2">
        <h1 className="text-2xl font-bold">Projects</h1>
      </div>
      <div className="relative space-y-6 pl-10">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-300" />
        {projects.map((project, index) => (
          <div key={index} className="relative hover:border hover:borde-2 hover:border-gray-900 p-2">
            <div className="absolute left-[-1.625rem] top-6 h-3 w-3 rounded-full bg-gray-400 ring-4 ring-white" />
            <Card className="border-none shadow-none p-0">
              <div className="flex gap-12 items-start">
                <div>
                  <Image
                    src={project.image || "/project.png"}
                    alt="Project 2"
                    className="h-56 w-56 rounded-lg object-cover"
                    width={224}
                    height={224}
                  />
                </div>
                <div className="flex-1">
                  <CardHeader className="flex items-center pb-4 pt-0 px-0">
                    <CardTitle className="text-left pt-4">{project.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {project.description.map((line, i) => (
                      <p key={i} className="mb-1 text-sm sm:text-base flex items-start gap-2">
                        <span className="font-bold text-gray-500">•</span>
                        <span>{line}</span>
                      </p>
                    ))}
                  </CardContent>
                  <CardFooter className="flex items-center gap-8 pt-4 px-0">
                    {
                    project.source &&
                    <Link
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm border rounded-lg py-1 px-3 hover:bg-gray-200 transition-colors"
                    >
                      <FaCode size={16} />
                      View Source
                    </Link>
                    }

                    {project.live && (
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm border rounded-lg py-1 px-3 hover:bg-gray-200 transition-colors"
                      >
                       <FiExternalLink size={16} />
                        Live
                      </Link>
                    )}
                  </CardFooter>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

    </>
  )
}