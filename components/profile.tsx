"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { profile } from "@/lib/data"
import { IconType } from "react-icons"

type ContactItemType = {
  key: string
  icon: IconType
  value: string
}

type SocialItemType = {
  name: string
  url: string
  icon: IconType
}

const ContactItem = ({ icon: Icon, value }: ContactItemType) => {
  if (!value) return null
  return (
    <div className="flex items-center gap-2 mb-2 w-full">
      <Icon size={16} className="shrink-0" />
      <span className="whitespace-nowrap">{value}</span>
    </div>
  )
}

const SocialIcon = ({ icon: Icon, url, name }: SocialItemType) => {
  if (!Icon) return null
  return (
    <Link href={url} target="_blank" key={name} className="text-xl">
      <Icon />
    </Link>
  )
}


export const Profile = () => {

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">

      <div className="sm:w-1/3">
        <Card className="border-none shadow-none">
          <CardHeader className="flex flex-col items-center">
            <div className="flex justify-center">
              <Image
                src={profile.avatar}
                alt="Avatar"
                className="h-32 w-32 rounded-full"
                width={96}
                height={96}
              />
            </div>
            <CardTitle className="text-center text-xl pt-4">{profile.name}</CardTitle>
          </CardHeader>

          <CardContent>
            {profile.contact.map((item) => (
              <ContactItem key={item.key} icon={item.icon} value={item.value} />
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="sm:w-2/3">
        <Card className="border-none shadow-none">
          <CardHeader className="pt-2">
            <CardTitle className="text-xl">{profile.title}</CardTitle>
          </CardHeader>

          <CardContent>
            <p>{profile.description}</p>
          </CardContent>

          <CardFooter className="gap-4 flex">
            {profile.social.map((item) => (
              <SocialIcon key={item.name} icon={item.icon} url={item.url} name={item.name} />
            ))}
          </CardFooter>
        </Card>
      </div>

    </div>
  )
}