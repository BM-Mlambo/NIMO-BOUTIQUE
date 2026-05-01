export default function Navbar(){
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
        <a href="/login" className="text-pink-700 font-medium hover:text-purple-900">Login</a>
        <a href="/signup" className="bg-pink-600 text-white px-4 py-1 rounded-md hover:bg-purple-700 transition">Signup</a>
            </div>

        </nav>
    )
}