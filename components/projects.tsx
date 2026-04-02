import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card"
import { projects } from "../lib/data"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import Link from "next/link"
import { FaCode } from "react-icons/fa"
import { FiExternalLink } from "react-icons/fi"





export const Projects = () => {


  return (
    <>
      <div className="pb-4">
        <h1 className="text-2xl font-bold">Projects</h1>
      </div>
      <div>
        {Array.from({ length: 3 }, () => projects[0]).map((project, index) => (
          <div key={index} className="hover:border hover:borde-2 hover:border-gray-900 p-2">
            <Card className="border-none shadow-none p-0">
              <div className="flex gap-12 items-start">
                <div>
                  <Image
                    src={project.image}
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
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {project.description}
                    </ReactMarkdown>
                  </CardContent>
                  <CardFooter className="flex items-center gap-8 pt-4 px-0">
                    <Link
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm border rounded-lg py-1 px-3 hover:bg-gray-200 transition-colors"
                    >
                      <FaCode size={16} />
                      View Source
                    </Link>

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
      </div >

    </>
  )
}