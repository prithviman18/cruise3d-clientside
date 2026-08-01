import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import HomePage from '../../pages/HomePage'
import UIDemo from '../../pages/UIDemo'
import ProductListPage from '../../features/products/pages/ProductListPage'
import ProductDetailPage from '../../features/products/pages/ProductDetailPage'
import CartPage from '../../features/cart/pages/CartPage'
import CheckoutPage from '../../features/orders/pages/CheckoutPage'
import OrderDetailPage from '../../features/orders/pages/OrderDetailPage'
import LoginPage from '../../features/auth/pages/LoginPage'
import RegisterPage from '../../features/auth/pages/RegisterPage'
import UserProfilePage from '../../features/profile/pages/UserProfilePage'
import AdminDashboardPage from '../../features/admin/pages/AdminDashboardPage'
import AdminProductsPage from '../../features/admin/pages/AdminProductsPage'
import AdminOrdersPage from '../../features/admin/pages/AdminOrdersPage'
import AdminCategoriesPage from '../../features/admin/pages/AdminCategoriesPage'
import AdminTestimonialsPage from '../../features/admin/pages/AdminTestimonialsPage'
import { theme } from '../../styles/theme'

function PlaceholderPage({ title }: { title: string }) {
  const { colors, shadows } = theme

  return (
    <main className="px-6 py-24">
      <div 
        className="mx-auto max-w-4xl rounded-3xl border p-12 shadow-sm"
        style={{
          borderColor: colors.border.DEFAULT,
          backgroundColor: colors.surface.DEFAULT,
          boxShadow: shadows.sm,
        }}
      >
        <h1 
          className="text-3xl font-semibold"
          style={{ color: colors.text.primary }}
        >
          {title}
        </h1>
        <p 
          className="mt-4"
          style={{ color: colors.text.secondary }}
        >
          This page is not implemented yet.
        </p>
      </div>
    </main>
  )
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="ui-demo" element={<UIDemo />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="products/:productId" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="profile" element={<UserProfilePage />} />
          <Route path="orders" element={<PlaceholderPage title="Order History" />} />
          <Route path="orders/:orderId" element={<OrderDetailPage />} />
          <Route path="testimonials" element={<PlaceholderPage title="Testimonials" />} />
          <Route path="wishlist" element={<PlaceholderPage title="Wishlist" />} />

          <Route path="admin" element={<AdminDashboardPage />} />
          <Route path="admin/products" element={<AdminProductsPage />} />
          <Route path="admin/products/new" element={<AdminProductsPage />} />
          <Route path="admin/products/:productId/edit" element={<AdminProductsPage />} />
          <Route path="admin/orders" element={<AdminOrdersPage />} />
          <Route path="admin/categories" element={<AdminCategoriesPage />} />
          <Route path="admin/customers" element={<PlaceholderPage title="Customer Management" />} />
          <Route path="admin/testimonials" element={<AdminTestimonialsPage />} />
          <Route path="admin/newsletter" element={<PlaceholderPage title="Newsletter Subscribers" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}