import React, { useEffect, useState } from 'react'

function OrderPage() {
  const [orders, setOrders] = useState([])
  const [groupedOrders, setGroupedOrders] = useState({})
  const [expanded, setExpanded] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/orderproduct/get-orders")
        if (!res.ok) throw new Error("Failed to fetch orders")

        const data = await res.json()
        setOrders(data)

        // 🔥 Group by orderId
        const grouped = data.reduce((acc, item) => {
          if (!acc[item.orderId]) acc[item.orderId] = []
          acc[item.orderId].push(item)
          return acc
        }, {})

        setGroupedOrders(grouped)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const toggleExpand = (orderId) => {
    setExpanded(expanded === orderId ? null : orderId)
  }

  const getStatusColor = (status) => {
    if (status === "Success") return "bg-green-100 text-green-600"
    if (status === "Failed") return "bg-red-100 text-red-600"
    if (status === "Pending") return "bg-yellow-100 text-yellow-600"
    return "bg-gray-100 text-gray-600"
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        📦 Order Dashboard
      </h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="space-y-4">

          {Object.entries(groupedOrders).map(([orderId, items]) => {

            const total = items.reduce(
              (sum, i) => sum + (i.productPrice * i.qty), 0
            )

            return (
              <div key={orderId} className="bg-white rounded-xl shadow">

                {/* 🔥 HEADER ROW */}
                <div
                  onClick={() => toggleExpand(orderId)}
                  className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      Order #{orderId}
                    </p>
                    <p className="text-sm text-gray-500">
                      {items[0].bookerName}
                    </p>
                  </div>

                  <div className="text-indigo-600 font-bold">
                    Rs {total.toLocaleString()}
                  </div>

                  <div>
                    {expanded === orderId ? "▲" : "▼"}
                  </div>
                </div>

                {/* 🔽 DROPDOWN CONTENT */}
                {expanded === orderId && (
                  <div className="border-t p-4 space-y-3">

                    {items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center bg-gray-50 p-3 rounded"
                      >
                        <div>
                          <p className="font-medium">{item.productName}</p>
                          <p className="text-sm text-gray-500">
                            Qty: {item.qty}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold">
                            Rs {(item.productPrice * item.qty).toLocaleString()}
                          </p>

                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}

                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default OrderPage