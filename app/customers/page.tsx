"use client";

import { useEffect, useState } from "react";

type Customer = {
  id: string;
  name: string;
  email: string;
  city: string;
  country: string;
  purchaseDate: string;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchCustomers() {
    setLoading(true);
    const params = new URLSearchParams();
    if (city) params.append("city", city);
    if (country) params.append("country", country);

    const res = await fetch(`/api/customers?${params}`);
    const data = await res.json();
    setCustomers(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchCustomers();
  }, [city, country]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await fetch("/api/customers/upload", {
      method: "POST",
      body: formData,
    });

    fetchCustomers();
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Customers</h2>
        <input type="file" accept=".xlsx" onChange={handleUpload} />
      </div>

      <div className="flex gap-4 mb-4">
        <input
          placeholder="Filter by city"
          className="border px-3 py-2 rounded"
          onChange={(e) => setCity(e.target.value)}
        />
        <input
          placeholder="Filter by country"
          className="border px-3 py-2 rounded"
          onChange={(e) => setCountry(e.target.value)}
        />
      </div>

      {loading && <p>Loading...</p>}

      {!loading && customers.length === 0 && (
        <p className="text-gray-500">No customers found</p>
      )}

      {customers.length > 0 && (
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">City</th>
              <th className="text-left py-2">Country</th>
              <th className="text-left py-2">Purchase Date</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b last:border-0">
                <td className="py-2">{c.name}</td>
                <td className="py-2">{c.email}</td>
                <td className="py-2">{c.city}</td>
                <td className="py-2">{c.country}</td>
                <td className="py-2">
                  {new Date(c.purchaseDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}