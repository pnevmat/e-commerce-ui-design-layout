import { useState } from 'react'
import Nav from './components/Nav'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import AccountPage from './pages/AccountPage'
import AdminPage from './pages/AdminPage'
import { products } from './data'
import type { CartItem, Product } from './data'

type Page = 'home' | 'catalog' | 'product' | 'cart' | 'account' | 'admin'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set())
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0])

  const navigate = (page: string) => {
    setCurrentPage(page as Page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const viewProduct = (product: Product) => {
    setSelectedProduct(product)
    navigate('product')
  }

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { product, qty: 1 }]
    })
  }

  const updateQty = (productId: number, qty: number) => {
    setCartItems(prev => prev.map(i => i.product.id === productId ? { ...i, qty } : i))
  }

  const removeFromCart = (productId: number) => {
    setCartItems(prev => prev.filter(i => i.product.id !== productId))
  }

  const toggleWishlist = (product: Product) => {
    setWishlistIds(prev => {
      const next = new Set(prev)
      if (next.has(product.id)) next.delete(product.id)
      else next.add(product.id)
      return next
    })
  }

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0)
  const wishlistCount = wishlistIds.size

  const sharedProductProps = {
    onViewProduct: viewProduct,
    onAddToCart: addToCart,
    onToggleWishlist: toggleWishlist,
    wishlistIds,
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Nav shown on all pages except admin */}
      {currentPage !== 'admin' && (
        <Nav
          currentPage={currentPage}
          onNavigate={navigate}
          cartCount={cartCount}
          wishlistCount={wishlistCount}
        />
      )}

      {/* Page routing */}
      {currentPage === 'home' && (
        <HomePage onNavigate={navigate} {...sharedProductProps} />
      )}

      {currentPage === 'catalog' && (
        <CatalogPage onNavigate={navigate} {...sharedProductProps} />
      )}

      {currentPage === 'product' && (
        <ProductDetailPage
          product={selectedProduct}
          onNavigate={navigate}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          isWishlisted={wishlistIds.has(selectedProduct.id)}
          wishlistIds={wishlistIds}
          onViewProduct={viewProduct}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage
          cartItems={cartItems}
          onNavigate={navigate}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
        />
      )}

      {currentPage === 'account' && (
        <AccountPage onNavigate={navigate} />
      )}

      {currentPage === 'admin' && (
        <>
          <Nav
            currentPage={currentPage}
            onNavigate={navigate}
            cartCount={cartCount}
            wishlistCount={wishlistCount}
          />
          <AdminPage onNavigate={navigate} />
        </>
      )}
    </div>
  )
}
