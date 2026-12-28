const Order = require("../model/Order");
const sendEmail = require("../utils/sendEmail");
const mongoose = require("mongoose");
const Razorpay = require("razorpay");
const Product = require("../model/Product");

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

//Create a new order
const createOrder = async (req, res) => {
  try {
    const { items, address, paymentId, razorpayOrderId } = req.body;

    // Validate cart items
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

    // Check whether all requested products exist
    if (products.length !== new Set(productIds.map(String)).size) {
      return res.status(400).json({
        message: "One or more products were not found",
      });
    }

    const productMap = new Map(
      products.map((product) => [product._id.toString(), product]),
    );

    const totalPaise = items.reduce((total, item) => {
      const product = productMap.get(item.productId.toString());

      return total + Math.round(product.price * 100) * item.qty;
    }, 0);

    if (totalPaise <= 0) {
      return res.status(400).json({
        message: "Invalid order amount",
      });
    }

    // Validate payment details
    if (!paymentId || !razorpayOrderId) {
      return res.status(400).json({
        message: "Payment details are missing",
      });
    }

    // Fetch payment details from Razorpay
    const payment = await razorpayInstance.payments.fetch(paymentId);

    // Verify Razorpay payment
    if (
      payment.order_id !== razorpayOrderId ||
      payment.amount !== totalPaise ||
      payment.currency !== "INR" ||
      payment.status !== "captured"
    ) {
      return res.status(400).json({
        message: "Payment verification failed",
      });
    }

    const trustedItems = items.map((item) => {
      const product = productMap.get(item.productId.toString());

      return {
        productId: product._id,
        qty: item.qty,
        price: Math.round(product.price * 100) / 100,
      };
    });

    // Convert paise back to rupees for MongoDB
    const totalAmount = totalPaise / 100;

    // Create order
    const order = new Order({
      user: req.user._id,
      items: trustedItems,
      totalAmount,
      address,
      paymentId,
    });

    await order.save();

    const message = `Dear ${req.user.name},

Your order has been successfully created.

Order ID: ${order._id}
Total Amount: ${order.totalAmount}

Shipping Address:
${order.address.street}, ${order.address.city}, ${order.address.postalCode}, ${order.address.country}

Thank you for shopping with us!

Best regards,
Cartify Team`;

    try {
      await sendEmail(req.user.email, "Order Created", message);
    } catch (emailError) {
      console.error("Order confirmation email failed:", emailError);
    }

    return res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating order",
      error: error.message,
    });
  }
};

const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate(
      "items.productId",
      "name price",
    );
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate("user", "id name");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = status;
      await order.save();
      res.json({ message: "Order status updated", order });
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error updating order status", error });
  }
};

module.exports = {
  createOrder,
  myOrders,
  getOrders,
  updateOrderStatus,
};
