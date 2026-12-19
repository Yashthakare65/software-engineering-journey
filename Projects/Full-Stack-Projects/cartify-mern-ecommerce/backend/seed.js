// Run from the backend directory with: node seed.js
// This script upserts only the sample users, products, and orders defined below.

const path = require("path");
const dotenv = require("dotenv");
const dns = require("dns");

// Match index.js: Atlas SRV connection strings need SRV DNS lookups.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

dotenv.config({ path: path.join(__dirname, ".env") });

const connectDB = require("./config/db");
const User = require("./model/User");
const Product = require("./model/Product");
const Order = require("./model/Order");

const ADMIN_EMAIL = "admin@cartify.example";
const ADMIN_PASSWORD = "CHANGE_THIS_ADMIN_PASSWORD";

const userSamples = [
  { name: "Cartify Admin", email: ADMIN_EMAIL, role: "admin" },
  { name: "Aarav Sharma", email: "aarav.sharma@example.com", role: "user" },
  { name: "Mia Chen", email: "mia.chen@example.com", role: "user" },
  { name: "Noah Williams", email: "noah.williams@example.com", role: "user" },
  { name: "Priya Patel", email: "priya.patel@example.com", role: "user" },
  { name: "Lucas Martin", email: "lucas.martin@example.com", role: "user" },
];

const productSamples = [
  {
    name: "Everyday Canvas Backpack",
    description:
      "A durable 20-liter canvas backpack with a padded laptop sleeve and water-resistant lining.",
    price: 59.99,
    category: "Bags",
    stock: 42,
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    numReviews: 38,
  },
  {
    name: "Minimal Leather Wallet",
    description:
      "A slim full-grain leather wallet with six card slots and a lined bill compartment.",
    price: 34.5,
    category: "Accessories",
    stock: 68,
    imageUrl:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    numReviews: 24,
  },
  {
    name: "Classic Analog Watch",
    description:
      "A stainless-steel analog watch with a clean dial, mineral glass, and adjustable bracelet.",
    price: 129,
    category: "Accessories",
    stock: 19,
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    numReviews: 51,
  },
  {
    name: "Wireless Noise-Canceling Headphones",
    description:
      "Comfortable over-ear headphones with active noise cancellation and up to 30 hours of battery life.",
    price: 189.99,
    category: "Electronics",
    stock: 27,
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    rating: 4.6,
    numReviews: 73,
  },
  {
    name: "Portable Bluetooth Speaker",
    description:
      "A compact, splash-resistant Bluetooth speaker with balanced sound and a 12-hour battery.",
    price: 79,
    category: "Electronics",
    stock: 34,
    imageUrl:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
    rating: 4.4,
    numReviews: 29,
  },
  {
    name: "Mechanical Keyboard",
    description:
      "A tenkeyless mechanical keyboard with tactile switches, white backlighting, and a detachable USB-C cable.",
    price: 94.99,
    category: "Electronics",
    stock: 16,
    imageUrl:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    numReviews: 42,
  },
  {
    name: "Ceramic Pour-Over Set",
    description:
      "A handmade ceramic dripper and matching mug for a simple, consistent pour-over coffee ritual.",
    price: 42,
    category: "Home & Kitchen",
    stock: 31,
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    rating: 4.6,
    numReviews: 18,
  },
  {
    name: "Insulated Steel Water Bottle",
    description:
      "A double-wall stainless-steel bottle that keeps drinks cold for 24 hours or hot for 12.",
    price: 28.95,
    category: "Home & Kitchen",
    stock: 83,
    imageUrl:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    numReviews: 64,
  },
  {
    name: "Linen Table Runner",
    description:
      "A soft, prewashed linen table runner in a natural oat shade, sized for everyday dining.",
    price: 36,
    category: "Home & Kitchen",
    stock: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=80",
    rating: 4.3,
    numReviews: 12,
  },
  {
    name: "Cotton Crewneck T-Shirt",
    description:
      "A relaxed-fit crewneck tee made from breathable, midweight organic cotton.",
    price: 24,
    category: "Clothing",
    stock: 96,
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    rating: 4.4,
    numReviews: 37,
  },
  {
    name: "Everyday Denim Jacket",
    description:
      "A classic mid-wash denim jacket with sturdy metal buttons and two chest pockets.",
    price: 88,
    category: "Clothing",
    stock: 22,
    imageUrl:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    rating: 4.6,
    numReviews: 21,
  },
  {
    name: "Merino Wool Beanie",
    description:
      "A soft rib-knit beanie made with responsibly sourced merino wool for cool-weather comfort.",
    price: 32,
    category: "Clothing",
    stock: 44,
    imageUrl:
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    numReviews: 16,
  },
  {
    name: "Trail Running Shoes",
    description:
      "Lightweight trail shoes with grippy rubber outsoles, breathable mesh, and cushioned midsoles.",
    price: 112,
    category: "Footwear",
    stock: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    numReviews: 46,
  },
  {
    name: "Leather Everyday Sneakers",
    description:
      "Versatile low-top sneakers with a smooth leather upper and a cushioned removable insole.",
    price: 98,
    category: "Footwear",
    stock: 29,
    imageUrl:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    rating: 4.4,
    numReviews: 31,
  },
  {
    name: "Polarized Sunglasses",
    description:
      "Lightweight polarized sunglasses with UV400 lenses and a durable recycled acetate frame.",
    price: 55,
    category: "Accessories",
    stock: 52,
    imageUrl:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    numReviews: 27,
  },
  {
    name: "Desk Plant Starter Kit",
    description:
      "A low-maintenance succulent, ceramic planter, and care card, ready for a sunny desk or shelf.",
    price: 26.5,
    category: "Home & Kitchen",
    stock: 37,
    imageUrl:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    numReviews: 14,
  },
  {
    name: "Compact Travel Umbrella",
    description:
      "A wind-resistant compact umbrella with an automatic open-close button and a travel sleeve.",
    price: 31.99,
    category: "Accessories",
    stock: 41,
    imageUrl:
      "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=900&q=80",
    rating: 4.2,
    numReviews: 19,
  },
  {
    name: "Wireless Charging Stand",
    description:
      "A weighted Qi-compatible charging stand for phones, with portrait and landscape viewing angles.",
    price: 39.99,
    category: "Electronics",
    stock: 33,
    imageUrl:
      "https://images.unsplash.com/photo-1591290619762-c588c5a1d50b?auto=format&fit=crop&w=900&q=80",
    rating: 4.3,
    numReviews: 22,
  },
];

// Stable keys make order upserts repeatable without adding schema fields.
const orderSamples = [
  {
    key: "seed-order-001",
    user: 1,
    lines: [
      [0, 1],
      [7, 2],
    ],
    status: "delivered",
    paymentId: "seed_payment_001",
  },
  {
    key: "seed-order-002",
    user: 2,
    lines: [[3, 1]],
    status: "shipped",
    paymentId: "seed_payment_002",
  },
  {
    key: "seed-order-003",
    user: 3,
    lines: [
      [9, 2],
      [14, 1],
    ],
    status: "pending",
  },
  {
    key: "seed-order-004",
    user: 4,
    lines: [
      [12, 1],
      [11, 1],
    ],
    status: "delivered",
    paymentId: "seed_payment_004",
  },
  {
    key: "seed-order-005",
    user: 5,
    lines: [
      [2, 1],
      [1, 1],
    ],
    status: "shipped",
    paymentId: "seed_payment_005",
  },
  {
    key: "seed-order-006",
    user: 1,
    lines: [
      [6, 1],
      [7, 1],
      [15, 1],
    ],
    status: "delivered",
    paymentId: "seed_payment_006",
  },
  { key: "seed-order-007", user: 2, lines: [[5, 1]], status: "pending" },
  {
    key: "seed-order-008",
    user: 3,
    lines: [
      [10, 1],
      [9, 1],
    ],
    status: "shipped",
    paymentId: "seed_payment_008",
  },
  {
    key: "seed-order-009",
    user: 4,
    lines: [
      [4, 1],
      [17, 1],
    ],
    status: "delivered",
    paymentId: "seed_payment_009",
  },
  {
    key: "seed-order-010",
    user: 5,
    lines: [
      [13, 1],
      [14, 1],
    ],
    status: "pending",
  },
  {
    key: "seed-order-011",
    user: 1,
    lines: [
      [0, 1],
      [8, 1],
    ],
    status: "shipped",
    paymentId: "seed_payment_011",
  },
  {
    key: "seed-order-012",
    user: 2,
    lines: [
      [16, 1],
      [7, 1],
    ],
    status: "delivered",
    paymentId: "seed_payment_012",
  },
];

async function upsertUser(sample, hashedPassword) {
  return User.findOneAndUpdate(
    { email: sample.email },
    {
      $set: {
        name: sample.name,
        password: hashedPassword,
        role: sample.role,
        verified: true,
      },
      $setOnInsert: { email: sample.email },
    },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
  );
}

async function upsertProduct(sample) {
  return Product.findOneAndUpdate(
    { name: sample.name },
    { $set: sample },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
  );
}

async function seed() {
  if (!process.env.MONGO_URL) {
    throw new Error(
      "MONGO_URL is missing. Set it in backend/.env before running the seed script.",
    );
  }

  await connectDB();

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const users = [];
  for (const sample of userSamples)
    users.push(await upsertUser(sample, passwordHash));

  const products = [];
  for (const sample of productSamples)
    products.push(await upsertProduct(sample));

  const addresses = [
    {
      fullName: "Aarav Sharma",
      street: "14 Park Street",
      city: "Kolkata",
      postalCode: "700016",
      country: "India",
    },
    {
      fullName: "Mia Chen",
      street: "28 Lakeview Road",
      city: "Bengaluru",
      postalCode: "560001",
      country: "India",
    },
    {
      fullName: "Noah Williams",
      street: "6 Green Avenue",
      city: "Mumbai",
      postalCode: "400001",
      country: "India",
    },
    {
      fullName: "Priya Patel",
      street: "51 River Walk",
      city: "Ahmedabad",
      postalCode: "380001",
      country: "India",
    },
    {
      fullName: "Lucas Martin",
      street: "9 Hill Road",
      city: "Pune",
      postalCode: "411001",
      country: "India",
    },
  ];

  let orderCount = 0;
  for (const sample of orderSamples) {
    const items = sample.lines.map(([productIndex, qty]) => ({
      productId: products[productIndex]._id,
      qty,
      price: products[productIndex].price,
    }));
    const order = {
      user: users[sample.user]._id,
      items,
      totalAmount: Number(
        items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2),
      ),
      address: addresses[sample.user - 1],
      status: sample.status,
    };
    if (sample.paymentId) order.paymentId = sample.paymentId;

    await Order.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(
          require("crypto")
            .createHash("sha256")
            .update(sample.key)
            .digest("hex")
            .slice(0, 24),
        ),
      },
      { $set: order },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );
    orderCount += 1;
  }

  console.log(
    `Seed complete: ${users.length} users, ${products.length} products, ${orderCount} orders.`,
  );
  console.log(`Admin login: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
}

seed()
  .catch((error) => {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
  });
