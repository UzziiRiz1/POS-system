"use client"

// Mock API functions for demo purposes
// In a real application, these would make actual API calls to your backend

// Mock data
const mockProducts = [
  {
    id: "1",
    name: "Coffee",
    description: "Freshly brewed coffee",
    price: 3.99,
    stock: 100,
    category: "beverage",
  },
  {
    id: "2",
    name: "Sandwich",
    description: "Chicken sandwich with lettuce and tomato",
    price: 7.99,
    stock: 20,
    category: "food",
  },
  {
    id: "3",
    name: "Salad",
    description: "Fresh garden salad with vinaigrette",
    price: 6.99,
    stock: 15,
    category: "food",
  },
  {
    id: "4",
    name: "Soda",
    description: "Carbonated soft drink",
    price: 2.49,
    stock: 50,
    category: "beverage",
  },
  {
    id: "5",
    name: "Laptop",
    description: "15-inch laptop with 8GB RAM",
    price: 899.99,
    stock: 5,
    category: "electronics",
  },
  {
    id: "6",
    name: "T-Shirt",
    description: "Cotton t-shirt, various sizes",
    price: 19.99,
    stock: 30,
    category: "clothing",
  },
]

const mockUsers = [
  {
    id: "1",
    username: "admin",
    email: "admin@smartpos.com",
    role: "admin",
    createdAt: "2023-01-01T00:00:00.000Z",
  },
  {
    id: "2",
    username: "cashier",
    email: "cashier@smartpos.com",
    role: "cashier",
    createdAt: "2023-01-02T00:00:00.000Z",
  },
]

const mockOrders = [
  {
    id: "order1",
    userId: "2",
    userName: "cashier",
    items: [
      {
        productId: "1",
        productName: "Coffee",
        quantity: 2,
        price: 3.99,
      },
      {
        productId: "2",
        productName: "Sandwich",
        quantity: 1,
        price: 7.99,
      },
    ],
    total: 15.97,
    status: "completed",
    createdAt: "2023-05-20T10:30:00.000Z",
  },
  {
    id: "order2",
    userId: "2",
    userName: "cashier",
    items: [
      {
        productId: "3",
        productName: "Salad",
        quantity: 1,
        price: 6.99,
      },
      {
        productId: "4",
        productName: "Soda",
        quantity: 2,
        price: 2.49,
      },
    ],
    total: 11.97,
    status: "pending",
    createdAt: "2023-05-21T14:45:00.000Z",
  },
  {
    id: "order3",
    userId: "1",
    userName: "admin",
    items: [
      {
        productId: "5",
        productName: "Laptop",
        quantity: 1,
        price: 899.99,
      },
    ],
    total: 899.99,
    status: "completed",
    createdAt: "2023-05-22T09:15:00.000Z",
  },
  {
    id: "order4",
    userId: "2",
    userName: "cashier",
    items: [
      {
        productId: "6",
        productName: "T-Shirt",
        quantity: 3,
        price: 19.99,
      },
    ],
    total: 59.97,
    status: "cancelled",
    createdAt: "2023-05-23T16:20:00.000Z",
  },
]

// Helper function to simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Dashboard Stats
export async function fetchDashboardStats() {
  await delay(800)

  return {
    totalSales: mockOrders.filter((order) => order.status === "completed").reduce((sum, order) => sum + order.total, 0),
    totalOrders: mockOrders.length,
    totalProducts: mockProducts.length,
    totalCustomers: 10, // Mock value
  }
}

// Products API
export async function fetchProducts() {
  await delay(800)
  return [...mockProducts]
}

export async function createProduct(productData: any) {
  await delay(500)

  const newProduct = {
    ...productData,
    id: `product${Date.now()}`,
  }

  // In a real app, this would be saved to a database
  mockProducts.push(newProduct)

  return newProduct
}

export async function updateProduct(id: string, productData: any) {
  await delay(500)

  const index = mockProducts.findIndex((product) => product.id === id)

  if (index !== -1) {
    mockProducts[index] = {
      ...mockProducts[index],
      ...productData,
    }

    return mockProducts[index]
  }

  throw new Error("Product not found")
}

export async function deleteProduct(id: string) {
  await delay(500)

  const index = mockProducts.findIndex((product) => product.id === id)

  if (index !== -1) {
    mockProducts.splice(index, 1)
    return true
  }

  throw new Error("Product not found")
}

// Orders API
export async function fetchOrders() {
  await delay(800)
  return [...mockOrders]
}

export async function fetchRecentOrders() {
  await delay(500)

  // Sort by date and take the 5 most recent
  return [...mockOrders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)
}

export async function updateOrderStatus(id: string, status: "pending" | "completed" | "cancelled") {
  await delay(500)

  const index = mockOrders.findIndex((order) => order.id === id)

  if (index !== -1) {
    mockOrders[index] = {
      ...mockOrders[index],
      status,
    }

    return mockOrders[index]
  }

  throw new Error("Order not found")
}

// Users API
export async function fetchUsers() {
  await delay(800)
  return [...mockUsers]
}

export async function createUser(userData: any) {
  await delay(500)

  const newUser = {
    ...userData,
    id: `user${Date.now()}`,
    createdAt: new Date().toISOString(),
  }

  // In a real app, this would be saved to a database
  mockUsers.push(newUser)

  return newUser
}

export async function updateUser(id: string, userData: any) {
  await delay(500)

  const index = mockUsers.findIndex((user) => user.id === id)

  if (index !== -1) {
    mockUsers[index] = {
      ...mockUsers[index],
      ...userData,
    }

    return mockUsers[index]
  }

  throw new Error("User not found")
}

export async function deleteUser(id: string) {
  await delay(500)

  const index = mockUsers.findIndex((user) => user.id === id)

  if (index !== -1) {
    mockUsers.splice(index, 1)
    return true
  }

  throw new Error("User not found")
}
