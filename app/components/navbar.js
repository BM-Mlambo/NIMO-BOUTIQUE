"use client"
import { useEffect,useState,Fragment, use } from "react"
export default function Navbar(){
    const [user,setUser]=useState(null)
    useEffect(()=>{
        try{
            const loggedInuser=localStorage.getItem("user")
            if(!loggedInuser ||loggedInuser==="undefined")return
            setUser(JSON.parse(loggedInuser))
        }
        catch(error){
            console.log("invalid user in local storage")
            localStorage.removeItem("user")
        }
},[])
const getinitials=(email)=>{
    return email ? email.charAt(0).toUpperCase() : "?"
}
const handleLogout=()=>{
        localStorage.removeItem("user")
        window.location.href="/"
    }
    return(
        <nav className="flex justify-between items-center px-8 py-4 bg-pink-50 border-b border-purple-200">
            <h1 className="text-pink-700 text-4xl font-bold">Nimo Boutique</h1>
            <div className="flex gap-8">
                <a href="/" className="text-grey-700 hover:text-pink-600">Home</a>
                <a href="/shop" className="text-grey-700 hover:text-pink-600">Shop</a>
                <a href="/about" className="text-grey-700 hover:text-pink-600">About</a>
                <a href="/contact" className="text-grey-700 hover:text-pink-600">Contact</a>

            </div>
            <div className="flex items-center gap-4">
                {
                    user? (
                        <Fragment>
                            <p className="text-grey-700 font-medium">Welcome, {user.name}</p>
                            <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                                {getinitials(user.email)}
                            </div>
                            <button onClick={handleLogout} className="bg-red-500 text-white rounded-lg hover:bg-red-600 hover:scale-105 transition duration-200 cursor-pointer shadow-md">Log Out</button>
                        </Fragment>
                    ):(
                        <Fragment>
                            <a href="/login" className="text-pink-700 font-medium hover:text-purple-900">Login</a>
        <a href="/signup" className="bg-pink-600 text-white px-4 py-1 rounded-md hover:bg-purple-700 transition">Signup</a>

                        </Fragment>
                    )
                }
        
            </div>

        </nav>
    )
}