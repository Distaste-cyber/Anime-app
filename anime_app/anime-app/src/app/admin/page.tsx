"use client"
import { useRouter } from "next/navigation";

const Admin:React.FC = () => {

    const router = useRouter();
    return(
        <div className="bg-blue-950 w-screen h-screen flex items-center justify-center">
            <button className="px-4 py-2 cursor-pointer hover:text-blue-200 hover:bg-blue-950 text-lg font-bold mx-2 rounded-md border-black
            bg-blue-200 text-blue-950 mt-3" onClick={() => router.push('/')}> Home</button>
        </div>
    )
}

export default Admin;