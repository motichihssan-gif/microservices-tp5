const axios = require('axios');

async function runTests() {
    console.log("--- Starting Microservices Test ---\n");

    let customerId;
    let bookId;

    // 1. Test Customers Service
    try {
        console.log("1. Testing Customers Service (Port 5555)");
        const res = await axios.post('http://localhost:5555/customer', {
            name: "John Doe",
            email: "john@example.com"
        });
        console.log("   ✅ POST /customer:", res.data);

        const getRes = await axios.get('http://localhost:5555/customers');
        const customers = getRes.data.customers;
        console.log(`   ✅ GET /customers: Found ${customers.length} customers`);
        customerId = customers[customers.length - 1]._id;
    } catch (e) {
        console.error("   ❌ Customers Service Error:", e.message);
    }

    // 2. Test Books Service
    try {
        console.log("\n2. Testing Books Service (Port 4545)");
        const res = await axios.post('http://localhost:4545/book', {
            title: "Microservices with Node.js",
            author: "Jane Smith",
            publisher: "Tech Press"
        });
        console.log("   ✅ POST /book:", res.data);

        const getRes = await axios.get('http://localhost:4545/books');
        const books = getRes.data;
        console.log(`   ✅ GET /books: Found ${books.length} books`);
        bookId = books[books.length - 1]._id;
    } catch (e) {
        console.error("   ❌ Books Service Error:", e.message);
    }

    // 3. Test Orders Service (Aggregation)
    if (customerId && bookId) {
        try {
            console.log("\n3. Testing Orders Service (Port 6666)");

            // Create Order
            const res = await axios.post('http://localhost:6666/order', {
                CustomerID: customerId,
                BookID: bookId,
                initialDate: new Date().toISOString(),
                deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
            });
            console.log("   ✅ POST /order:", res.data);

            // Get Orders to find the newly created order ID
            const getOrders = await axios.get('http://localhost:6666/orders');
            const orders = getOrders.data;
            const orderId = orders[orders.length - 1]._id;

            // Test Aggregation Endpoint
            console.log("\n--- Testing Aggregation (The Magic Route) ---");
            const detailRes = await axios.get(`http://localhost:6666/order/${orderId}`);
            console.log(`   ✅ GET /order/${orderId} result:`);
            console.log(JSON.stringify(detailRes.data, null, 2));

        } catch (e) {
            console.error("   ❌ Orders Service Error:", e.message);
        }
    } else {
        console.log("\n⚠️ Skipping Orders test because Customer or Book creation failed.");
    }
}

runTests();
