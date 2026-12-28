const Razorpay = require("razorpay");
const crypto = require("crypto");
const Product = require("../model/Product");
const mongoose = require("mongoose");

const createdOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Invalid cart items",
      });
    }

    // Validate product IDs and quantities
    for (const item of items) {
      if (
        !item.productId ||
        !mongoose.isValidObjectId(item.productId) ||
        !Number.isInteger(item.qty) ||
        item.qty <= 0
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity",
        });
      }
    }

    // Fetch actual products from MongoDB
    const productIds = items.map((item) => item.productId);

    const products = await Product.find({
      _id: { $in: productIds },
    });

    if (products.length !== new Set(productIds.map(String)).size) {
      return res.status(400).json({
        message: "One or more products were not found",
      });
    }

    // Calculate total using database prices
    const productMap = new Map(
      products.map((product) => [product._id.toString(), product]),
    );

    const totalPaise = items.reduce((total, item) => {
      const product = productMap.get(item.productId.toString());

      return total + Math.round(product.price * 100) * item.qty;
    }, 0);

    if (totalPaise <= 0) {
      return res.status(400).json({
        message: "Invalid payment amount",
      });
    }

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await instance.orders.create({
      amount: totalPaise,
      currency: "INR",
      receipt: crypto.randomBytes(10).toString("hex"),
    });

    res.status(200).json({
      ...order,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);

    res.status(500).json({
      message: "Unable to create payment order",
    });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        message: "Missing payment details",
      });
    }

    // Step 1: Generate expected signature
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    // Step 2: Compare signatures safely
    const received = Buffer.from(razorpay_signature, "hex");
    const generated = Buffer.from(generatedSignature, "hex");

    if (
      received.length !== generated.length ||
      !crypto.timingSafeEqual(received, generated)
    ) {
      return res.status(400).json({
        message: "Payment verification failed",
      });
    }

    // Step 3: Fetch actual payment details from Razorpay
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const payment = await instance.payments.fetch(razorpay_payment_id);

    // Step 4: Confirm payment belongs to our Razorpay order
    if (payment.order_id !== razorpay_order_id) {
      return res.status(400).json({
        message: "Payment order mismatch",
      });
    }

    // Step 5: Confirm payment is captured
    if (payment.status !== "captured") {
      return res.status(400).json({
        message: `Payment is not captured. Current status: ${payment.status}`,
      });
    }

    res.status(200).json({
      message: "Payment verified and captured successfully",
      paymentId: payment.id,
      status: payment.status,
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    res.status(500).json({
      message: "Unable to verify payment",
    });
  }
};

module.exports = { createdOrder, verifyPayment };
