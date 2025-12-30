import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Email Marketing Dashboard",
  description: "Manage email campaigns and customers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50`}>
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1">
            <Header />
            <main className="p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}




// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Email Marketing App",
//   description: "Professional email marketing platform",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className={inter.className}>
//       <body className="bg-gray-50 min-h-screen">
//         {/* Simple header */}
//         <header className="bg-white shadow-sm border-b">
//           <div className="px-6 py-4">
//             <div className="flex items-center justify-between">
//               <h1 className="text-2xl font-bold text-blue-600">EmailPro</h1>
//               <div className="flex items-center gap-4">
//                 <button className="text-gray-600 hover:text-gray-900">Dashboard</button>
//                 <button className="text-gray-600 hover:text-gray-900">Customers</button>
//                 <button className="text-gray-600 hover:text-gray-900">Campaigns</button>
//                 <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
//                   New Campaign
//                 </button>
//               </div>
//             </div>
//           </div>
//         </header>
        
//         <main className="p-6">
//           {children}
//         </main>
//       </body>
//     </html>
//   );
// }