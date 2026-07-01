import { profile } from "@/lib/data"



export const Copyright = () => {
  return (
    <div className="py-12 w-full flex justify-center items-center">
      <p className="text-sm text-gray-500">Copyright © {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </div>
  )
}