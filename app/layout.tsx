import "./globals.css"
import { Inter } from "next/font/google"
import { ClerkProvider } from "@clerk/nextjs"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "react-hot-toast"
import UserProfileSync from "@/components/user-profile-sync"
import Navigation from "@/components/navigation"
import { CartProvider } from "@/components/cart-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "FarmConnect",
  description: "Agri-commerce platform for farmers and buyers",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider
      appearance={{
        elements: {
          formButtonPrimary: "bg-green-600 hover:bg-green-700",
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider 
            attribute="class" 
            defaultTheme="light" 
            enableSystem={false}
            disableTransitionOnChange
            forcedTheme="light"
          >
            <CartProvider>
              <UserProfileSync />
              <Navigation />
              {children}
              <Toaster position="top-right" />
            </CartProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
