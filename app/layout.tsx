import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="flex h-screen">
          {/* Sidebar */}
          <aside className="w-64 bg-gray-900 text-white p-4">
            <h1 className="text-xl font-bold mb-6">Stock System</h1>
            <nav className="space-y-3 flex flex-col">
              <a href="/dashboard">Dashboard</a>
              <a href="/products">Products</a>
              <a href="/warehouses">Warehouses</a>
              <a href="/categories">Categories</a>
              <a href="/purchase-requests">Purchase Requests</a>
              <a href="/suppliers">Suppliers</a>
              <a href="/stock">Stock</a>
              <a href="/seller">Seller</a>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
