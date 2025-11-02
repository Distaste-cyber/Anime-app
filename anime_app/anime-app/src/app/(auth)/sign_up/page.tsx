"use client"
import { tryCatch } from "@/utils/tryCatch";
import { useState } from "react"

const SignUp = () => {
    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [repassword, setRepassword] = useState<string>("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validate();
        if (validationError){
            setError(validationError)
            return
        }

        const data = {
                    username: username,
                    email: email,
                    password: password,
                }

        const promise = fetch("http://127.0.0.1:8000/recommendar/auth/signup/", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(data),
            }).then(async (res) => {
                    if (!res.ok) {
                        const errorData = await res.json().catch(() => ({}));
                        throw new Error(errorData.detail || "HTTP error " + res.status);
                    }
                    return res.json();
                    });

        const {data: res, error: fetchError} = await tryCatch(promise)
        if (fetchError) {
        setError(fetchError.message);
        return;
        }

        if(error){
            console.log(error)
        } else {
            console.log(success)
        }
    }

    const validate = () => {
        if(!username.trim()) return "Username is required";
        if(!/\S+@\S+\.\S+/.test(email)) return "Invalid email format";
        if(password.trim().length < 6) return "Password must be at least 6 characters long";
        if(password !== repassword) return "Passwords do not match";
        return null
        
    }

    return(
        <div className="bg-blue-950 h-screen w-full flex justify-center items-center">
            <form onClick={handleSignUp} className="w-[40%] py-6 bg-blue-100 shadow-md shadow-blue-200
             flex flex-col justify-center items-center px-4 ">
                
                <h3 className="text-blue-950 w-full text-xl text-left">Enter your Username</h3>
                <input type="text" name="email" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-[90%] text-lg
                 px-2 py-2 my-2 bg-blue-300 shadow-md shadow-blue-900"/>

                <h3 className="text-blue-950 w-full text-xl text-left">Enter your email</h3>
                <input type="text" name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-[90%] text-lg
                 px-2 py-2 my-2 bg-blue-300 shadow-md shadow-blue-900"/>

                <h3 className="text-blue-950 w-full text-xl text-left">Enter your Password</h3>
                <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-[90%] text-lg px-2 py-2 my-2 bg-blue-300 shadow-md shadow-blue-900"/>
                
                <h3 className="text-blue-950 w-full text-xl text-left">Re-enter your password</h3>
                <input type="password" name="repassword" placeholder="repeat password" value={repassword} onChange={(e) => setRepassword(e.target.value)} className="w-[90%] text-lg px-2 py-2 my-2 bg-blue-300 shadow-md shadow-blue-900"/>
            
            <button className="px-4 py-2 cursor-pointer text-blue-200 bg-blue-950 text-lg font-bold mx-2 rounded-md border-black
            hover:bg-blue-200 hover:text-blue-950 mt-3"> Submit</button> 
            </form>

        </div>
    )
}

export default SignUp;