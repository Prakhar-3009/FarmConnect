'use client';

import { UserButton } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Package, 
  ShoppingCart, 
  UserCheck, 
  Crown,
  Home,
  Store,
  Menu,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/components/cart-context';

export default function Navigation() {
  const { isSignedIn, user } = useUser();
  const [userRole, setUserRole] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { state: cartState } = useCart();

  useEffect(() => {
    if (isSignedIn && user) {
      // Fetch user role from the API
      fetch('/api/user-profile')
        .then(res => {
          if (!res.ok) {
            throw new Error('Failed to fetch user profile');
          }
          return res.json();
        })
        .then(data => {
          if (data.success && data.profile) {
            setUserRole(data.profile.role);
          }
        })
        .catch(err => {
          console.error('Error fetching user role:', err);
          // Don't set role if there's an error
        });
    } else {
      setUserRole(null);
    }
  }, [isSignedIn, user]);

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">FarmConnect</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {!isSignedIn && (
              <Link href="/" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors">
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
            )}
            
            <Link href="/marketplace" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors">
              <Store className="w-4 h-4" />
              <span>Marketplace</span>
            </Link>

            {isSignedIn && (
              <>
                <Link href="/cart" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors relative">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Cart</span>
                  {cartState.items.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartState.items.length}
                    </span>
                  )}
                </Link>

                <Link href="/orders" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Orders</span>
                </Link>

                {userRole === 'admin' && (
                  <Link href="/dashboard/admin" className="flex items-center space-x-1 text-yellow-600 hover:text-yellow-700 transition-colors">
                    <Crown className="w-4 h-4" />
                    <span>Admin</span>
                  </Link>
                )}

                {userRole === 'farmer' && (
                  <Link href="/dashboard/farmer" className="flex items-center space-x-1 text-green-600 hover:text-green-700 transition-colors">
                    <UserCheck className="w-4 h-4" />
                    <span>Farmer</span>
                  </Link>
                )}

                {userRole === 'user' && (
                  <Link href="/dashboard/user" className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors">
                    <Package className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {isSignedIn ? (
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: 'w-8 h-8',
                    userButtonTrigger: 'focus:shadow-none',
                  }
                }}
              />
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/sign-in">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {!isSignedIn && (
                <Link
                  href="/"
                  className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Link>
              )}
              
              <Link
                href="/marketplace"
                className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Store className="w-4 h-4 mr-2" />
                Marketplace
              </Link>

              {isSignedIn && (
                <>
                  <Link
                    href="/cart"
                    className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Cart
                    {cartState.items.length > 0 && (
                      <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {cartState.items.length}
                      </span>
                    )}
                  </Link>

                  <Link
                    href="/orders"
                    className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Orders
                  </Link>

                  {userRole === 'admin' && (
                    <Link
                      href="/dashboard/admin"
                      className="flex items-center px-3 py-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-md"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Crown className="w-4 h-4 mr-2" />
                      Admin
                    </Link>
                  )}

                  {userRole === 'farmer' && (
                    <Link
                      href="/dashboard/farmer"
                      className="flex items-center px-3 py-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <UserCheck className="w-4 h-4 mr-2" />
                      Farmer
                    </Link>
                  )}

                  {userRole === 'user' && (
                    <Link
                      href="/dashboard/user"
                      className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Package className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
} 