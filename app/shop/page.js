"use client"
import { useState, useEffect } from "react"
export default function ShopPage(){
    const [shop, setShop]=useState([])
    const [loading, setloading]=useState(true)
    useEffect(()=>{
        fetch("/api/shop")
        .then((res)=>res.json())
        .then((data)=>{
            setShop(data)
            setloading(false)
        })
    },[])
    if(loading){
        return(
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-pink-700 text-xl font-medium">loading Products...</p>

            </div>
        )
    }
    return(
        <div className="min-h-screen bg-gray-50 px-8 py-10">
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-pink-700">Available Products</h1>
                <p className="text-gray-500 mt-2">Browse our selection of quality Products</p>

            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {shop.map((product)=>(
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                        <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                        />
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-3">
                                <h2 className="text-lg font-bold text-gray-800"> {product.name}</h2>
                                <span className="text-pink-700 font-bold text-sm">
                                    ksh {product.price.toLocaleString()}
                                </span>

                            </div>
                            <div className="flex gap-3 text-sm text-gray-500 mb-4">
                                <span>{product.brand}</span>
                                <span>{product.cartegory}</span>
                                <span>{product.gender}</span>
                                <span>{product.stock}</span>
                                <span>{product.description}</span>

                            </div>
                            <a 
                            href={`https://wa.me/254706839535?text=Hi,I am intrested in the ${product.title} going for ksh ${product.price.toLocaleString()}. Is it still available?`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 transition font-medium flex items-center justify-center gap-2"
                            
                            >Chat on Whatsapp

                            </a>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}