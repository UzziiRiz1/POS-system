import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, Users, Package, BarChart3 } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">SmartPOS</h1>
          <Link href="/login">
            <Button>Login</Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Modern Point of Sale System</h2>
          <p className="text-xl text-gray-600">
            A comprehensive solution for managing your business with ease. Built with Node.js, Express, MongoDB, and
            React.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <ShoppingCart className="h-10 w-10 text-gray-700 mb-2" />
              <CardTitle>Order Management</CardTitle>
              <CardDescription>Process orders quickly and efficiently</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Create, track, and manage orders with an intuitive interface.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Package className="h-10 w-10 text-gray-700 mb-2" />
              <CardTitle>Product Catalog</CardTitle>
              <CardDescription>Manage your inventory with ease</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Add, edit, and organize your products in categories.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-10 w-10 text-gray-700 mb-2" />
              <CardTitle>User Management</CardTitle>
              <CardDescription>Role-based access control</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Manage admins and cashiers with different permission levels.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-gray-700 mb-2" />
              <CardTitle>Analytics</CardTitle>
              <CardDescription>Insights into your business</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">View sales reports and track performance metrics.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/login">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
        </div>
      </main>

      <footer className="bg-white border-t mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2025 SmartPOS System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
