import Chatbot from "./components/chatbot"
import Image from "next/image"


export default function Home(){
  return(
    <div className="flex flex-col items-center pt-12 min-h-screen">
      <h1 className="text-pink-600 text-4xl font-bold">Welcome to Nimo Boutique</h1>
      <p className="text-gray-600 mt-5 italic"></p>Discover trendy outfits that match your style.<p/>
      <Chatbot/>
        <div className="rounded-3xl overflow-hidden shadow-2xl relative w-full px-4 py-6 ">
      <Image
        src="/nimo.jpg"
        alt="Nimo Boutique collection"
        width={500}
        height={800}
        className="w-full object-cover object-top"
      />
      </div>
      <button><a href="/login" className="mt-6 bg-pink-600 hover:bg-pink-700 text-white font-bold px-10 py-3 rounded-full text-lg shadow-lg hover:scale-105  transition-all duration-300">Shop Now</a> </button>
    </div>
  )
}