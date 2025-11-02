"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();

  const handleSignUp = () => router.push("/sign_up/");
  const handleLogIn = () => router.push("/log_in/");

  return (
    <nav className="flex flex-row justify-between py-3 px-6 bg-black">
      <div className="text-2xl font-bold text-blue-300">Logo Space</div>
      <ul className="flex flex-row justify-between px-4">
        <Link href="/"><li className="text-white cursor-pointer py-1 mx-2 text-lg">Home</li></Link>
        <Link href="/user"><li className="text-white cursor-pointer py-1 mx-2 text-lg">User</li></Link>
        <li className="text-white cursor-pointer py-1 mx-2 text-lg">About Us</li>
        <li className="text-white cursor-pointer py-1 mx-2 text-lg">Contact</li>
        <li className="text-white cursor-pointer py-1 mx-2 text-lg">Side Content</li>
        <li className="text-white cursor-pointer py-1 mx-2 text-lg">Side Content</li>
      </ul>
      <div className="flex flex-row py-2 ml-4">
        <button
          className="px-4 py-2 cursor-pointer text-white bg-black text-lg font-bold mx-2 rounded-md border-black hover:bg-white hover:text-black"
          onClick={handleSignUp}
        >
          Sign up
        </button>
        <button
          className="px-4 py-2 cursor-pointer text-white bg-black text-lg mx-2 font-bold rounded-md border-black hover:bg-white hover:text-black"
          onClick={handleLogIn}
        >
          Log In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
