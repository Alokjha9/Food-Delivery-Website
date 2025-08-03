// Menu data with food items
const menuData = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Fresh tomatoes, mozzarella cheese, basil, and olive oil on a crispy crust",
        price: 299,
        image: "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "pizza",
        restaurant: "Tony's Pizzeria"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        description: "Classic pepperoni with mozzarella cheese and tomato sauce",
        price: 349,
        image: "https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "pizza",
        restaurant: "Tony's Pizzeria"
    },
    {
        id: 3,
        name: "Classic Cheeseburger",
        description: "Juicy beef patty with cheese, lettuce, tomato, and special sauce",
        price: 249,
        image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "burger",
        restaurant: "Burger Haven"
    },
    {
        id: 4,
        name: "BBQ Bacon Burger",
        description: "Grilled beef patty with BBQ sauce, crispy bacon, and onion rings",
        price: 329,
        image: "https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "burger",
        restaurant: "Burger Haven"
    },
    {
        id: 5,
        name: "Chicken Pad Thai",
        description: "Stir-fried rice noodles with chicken, bean sprouts, and peanuts",
        price: 279,
        image: "https://images.pexels.com/photos/6419720/pexels-photo-6419720.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "asian",
        restaurant: "Asian Fusion"
    },
    {
        id: 6,
        name: "Chicken Fried Rice",
        description: "Wok-fried rice with tender chicken, vegetables, and soy sauce",
        price: 199,
        image: "https://images.pexels.com/photos/16743359/pexels-photo-16743359.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "asian",
        restaurant: "Asian Fusion"
    },
    {
        id: 7,
        name: "Sushi Platter",
        description: "Fresh assorted sushi rolls with wasabi and pickled ginger",
        price: 399,
        image: "https://images.pexels.com/photos/4197891/pexels-photo-4197891.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "asian",
        restaurant: "Sushi Express"
    },
    {
        id: 8,
        name: "Chocolate Cake",
        description: "Rich chocolate cake with creamy frosting and chocolate chips",
        price: 149,
        image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "dessert",
        restaurant: "Sweet Dreams"
    },
    {
        id: 9,
        name: "Strawberry Cheesecake",
        description: "Creamy cheesecake topped with fresh strawberries and berry sauce",
        price: 179,
        image: "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "dessert",
        restaurant: "Sweet Dreams"
    },
    {
        id: 10,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice with pulp",
        price: 89,
        image: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "drinks",
        restaurant: "Fresh Bar"
    },
    {
        id: 11,
        name: "Iced Coffee",
        description: "Cold brew coffee with ice and a touch of cream",
        price: 79,
        image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "drinks",
        restaurant: "Coffee Corner"
    },
    {
        id: 12,
        name: "Caesar Salad",
        description: "Crispy romaine lettuce with parmesan cheese, croutons, and Caesar dressing",
        price: 169,
        image: "https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400",
        category: "salad",
        restaurant: "Green Garden"
    }
];

// Function to get menu data
function getMenuData() {
    return menuData;
}

// Function to filter menu by category
function getMenuByCategory(category) {
    if (category === 'all') {
        return menuData;
    }
    return menuData.filter(item => item.category === category);
}

// Function to search menu items
function searchMenuItems(query) {
    const lowercaseQuery = query.toLowerCase();
    return menuData.filter(item => 
        item.name.toLowerCase().includes(lowercaseQuery) ||
        item.description.toLowerCase().includes(lowercaseQuery) ||
        item.restaurant.toLowerCase().includes(lowercaseQuery)
    );
}