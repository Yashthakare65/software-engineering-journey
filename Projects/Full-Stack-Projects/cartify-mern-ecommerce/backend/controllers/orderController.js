const Order = require("../models/orderModel");
const sendEmail = require("../utils/sendEmail");

//Create a new order
const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, address, paymentId } = req.body;
    if (!items || items.length === 0 || !totalAmount || !address) {
      return res.status(400).json({ message: " Invalid order data" });
    } else {
      const order = new Order({
        user: req.user._id,
        items,
        totalAmount,
        address,
        paymentId,
      });
      await order.save();
      const message = `Dear ${req.user.name},\n\nYour order has been successfully created. Here are the details:\n\nOrder ID: ${order._id}\nTotal Amount: ${order.totalAmount}\nShipping Address: ${order.address.street}, ${order.address.city}, ${order.address.postalCode}, ${order.address.country}\n\nThank you for shopping with us!\n\nBest regards,\nCatify Team`;
      await sendEmail(req.user.email, "Order Created", message);
      res.status(201).json({ message: "Order created successfully", order });
    }
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error });
  }
};
