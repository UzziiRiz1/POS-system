"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { fetchProducts } from "@/lib/api"
import { getUserInfo } from "@/lib/auth"
import { Minus, Plus, ShoppingCart, Trash2, Receipt } from "lucide-react"

interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
}

interface CartItem {
  product: Product
  quantity: number
}

export default function POSPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCheckoutDialogOpen, setIsCheckoutDialogOpen] = useState(false)
  const [isReceiptDialogOpen, setIsReceiptDialogOpen] = useState(false)
  const [completedOrder, setCompletedOrder] = useState<any>(null)
  const [paymentAmount, setPaymentAmount] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts()
        setProducts(data)

        // Extract unique categories
        const uniqueCategories = Array.from(new Set(data.map((product: Product) => product.category)))
        setCategories(uniqueCategories)
      } catch (error) {
        console.error("Failed to load products:", error)
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load products",
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [toast])

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id)

      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      } else {
        return [...prevCart, { product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === productId)

      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      } else {
        return prevCart.filter((item) => item.product.id !== productId)
      }
    })
  }

  const removeItemFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId))
  }

  const clearCart = () => {
    setCart([])
  }

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
  }

  const handleCheckout = async () => {
    try {
      const userInfo = await getUserInfo()

      const orderData = {
        userId: userInfo.id,
        userName: userInfo.username,
        items: cart.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
        })),
        total: calculateTotal(),
        status: "completed",
        createdAt: new Date().toISOString(),
      }

      // In a real app, this would be sent to the server
      // await createOrder(orderData)

      setCompletedOrder({
        ...orderData,
        id: `order${Date.now()}`,
        change: Number.parseFloat(paymentAmount) - calculateTotal(),
      })

      setIsCheckoutDialogOpen(false)
      setIsReceiptDialogOpen(true)

      // Clear the cart after successful checkout
      clearCart()

      toast({
        title: "Order completed",
        description: "The order has been processed successfully",
      })
    } catch (error) {
      console.error("Checkout error:", error)
      toast({
        variant: "destructive",
        title: "Checkout failed",
        description: "There was an error processing your order",
      })
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === "all" || product.category === activeCategory

    return matchesSearch && matchesCategory
  })

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col lg:flex-row gap-6">
      {/* Product Selection */}
      <div className="flex-1 space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Point of Sale</h2>
          <p className="text-muted-foreground">Process customer orders quickly and efficiently</p>
        </div>

        <div className="flex flex-col space-y-4">
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
          />

          <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="mb-4 flex flex-wrap">
              <TabsTrigger value="all">All</TabsTrigger>
              {categories.map((category) => (
                <TabsTrigger key={category} value={category} className="capitalize">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={activeCategory} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.length === 0 ? (
                  <p className="col-span-full text-center py-8 text-muted-foreground">No products found</p>
                ) : (
                  filteredProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <button
                          onClick={() => addToCart(product)}
                          className="flex flex-col h-full w-full text-left p-6 hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium">{product.name}</h3>
                            <span className="font-bold">${product.price.toFixed(2)}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2 flex-1">{product.description}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground capitalize">{product.category}</span>
                            <span className="text-xs">Stock: {product.stock}</span>
                          </div>
                        </button>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Cart */}
      <div className="w-full lg:w-96 flex flex-col">
        <Card className="flex-1">
          <CardContent className="p-6 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Current Order</h3>
              {cart.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearCart}>
                  Clear
                </Button>
              )}
            </div>

            <div className="flex-1 overflow-auto">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                  <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your cart is empty</p>
                  <p className="text-sm text-muted-foreground">Add products to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between border-b pb-4">
                      <div className="flex-1">
                        <h4 className="font-medium">{item.product.name}</h4>
                        <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => addToCart(item.product)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500"
                          onClick={() => removeItemFromCart(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>

              <Button
                className="w-full"
                size="lg"
                disabled={cart.length === 0}
                onClick={() => setIsCheckoutDialogOpen(true)}
              >
                <Receipt className="mr-2 h-4 w-4" />
                Checkout
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Checkout Dialog */}
      <Dialog open={isCheckoutDialogOpen} onOpenChange={setIsCheckoutDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
            <DialogDescription>Complete the order by collecting payment</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (0%)</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <label htmlFor="payment" className="text-sm font-medium">
                Payment Amount
              </label>
              <Input
                id="payment"
                type="number"
                step="0.01"
                min={calculateTotal()}
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder="Enter payment amount"
              />

              {paymentAmount && Number.parseFloat(paymentAmount) >= calculateTotal() && (
                <div className="flex justify-between mt-2">
                  <span>Change</span>
                  <span>${(Number.parseFloat(paymentAmount) - calculateTotal()).toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCheckoutDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCheckout}
              disabled={!paymentAmount || Number.parseFloat(paymentAmount) < calculateTotal()}
            >
              Complete Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={isReceiptDialogOpen} onOpenChange={setIsReceiptDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Receipt</DialogTitle>
            <DialogDescription>Order completed successfully</DialogDescription>
          </DialogHeader>

          {completedOrder && (
            <div className="space-y-4 py-4">
              <div className="border-b pb-2">
                <h3 className="text-center font-bold text-lg">SmartPOS</h3>
                <p className="text-center text-sm text-muted-foreground">
                  Receipt #{completedOrder.id.substring(0, 8)}
                </p>
                <p className="text-center text-sm text-muted-foreground">
                  {new Date(completedOrder.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm">Cashier: {completedOrder.userName}</p>

                <div className="border-t border-b py-2 space-y-2">
                  {completedOrder.items.map((item: any) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <div>
                        <span>{item.quantity}x </span>
                        <span>{item.productName}</span>
                      </div>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1 pt-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${completedOrder.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax (0%)</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>${completedOrder.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2">
                    <span>Payment</span>
                    <span>${Number.parseFloat(paymentAmount).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Change</span>
                    <span>${completedOrder.change.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground pt-4">
                <p>Thank you for your purchase!</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setIsReceiptDialogOpen(false)}>Close</Button>
            <Button variant="outline">Print Receipt</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
