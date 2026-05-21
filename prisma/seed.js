const {PrismaClient} = require("@prisma/client")
const prisma=new PrismaClient()
async function main(){
    await prisma.shop.createMany({
        data:[
            {title:"Denim Jacket", price:2500, brand: "Versace",  category: "Jackets", gender: "Men",  stock: 6,image:"https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZGVuaW0lMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D",  description: "Premium Versace-style jacket with luxury design.", featured: true,},
            {title:"Luxury Handbag", price:4200, brand: "Gucci",  category: "handbags", gender: "women",  stock: 5,image:"https://images.unsplash.com/photo-1680789526833-9b09dee3d68e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z3VjY2klMjBoYW5kYmFnc3xlbnwwfHwwfHx8MA%3D%3D",  description: "Luxury Gucci-inspired handbag with elegant design.", featured: true,},
            {title:"Puma t-shirts", price:2500, brand: "Puma",  category: "T-shirts", gender: "Unisex",  stock: 26,image:"https://images.unsplash.com/photo-1715609104156-c4d6a3ac8638?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fHB1bWElMjB0LXNoaXJ0fGVufDB8fDB8fHww",  description: "Soft Puma cotton t-shirt with modern fit.", featured: true,},
            {title:"Sneakers", price:3500, brand: "Nike",  category: "Shoes", gender: "Men",  stock: 15,image:"https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bmlrZSUyMHNuZWFrZXJzfGVufDB8fDB8fHww",  description: "Comfortable Nike sneakers built for everyday wear and sports.", featured: true,},
            {title:"Hoodies", price:2800, brand: "Addidas",  category: "Hoodies", gender: "Unisex",  stock: 16,image:"https://images.unsplash.com/photo-1674040759788-a1ad559ba57e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWRkaWRhcyUyMGhvb2RpZXN8ZW58MHx8MHx8fDA%3D",  description: "Warm Adidas hoodie with premium cotton fabric.", featured: false,},
            {title:"Dresses", price:3000, brand: "Zara",  category: "Dresses", gender: "women",  stock: 26,image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHJlc3N8ZW58MHx8MHx8fDA%3D",  description: "Stylish Zara dress perfect for casual and evening wear.", featured: false,}
        ]
    })
    console.log("shop seeded successfully")
}
main()
.catch(console.error)
.finally(()=>prisma.$disconnect)//allways disconnect from db when done.