const express = require('express');
const User = require('../models/User');
const Auction = require('../models/Auction');
const Bid = require('../models/Bid');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authMiddleware, adminMiddleware);

// Get dashboard statistics
router.get('/stats/dashboard', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAuctions = await Auction.countDocuments();
    const totalBids = await Bid.countDocuments();
    const activeAuctions = await Auction.countDocuments({ status: 'active' });
    const endedAuctions = await Auction.countDocuments({ status: 'ended' });

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('-password');

    const recentAuctions = await Auction.find()
      .populate('seller', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalUsers,
        totalAuctions,
        totalBids,
        activeAuctions,
        endedAuctions,
      },
      recentUsers,
      recentAuctions,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users with filters
router.get('/users/all', async (req, res) => {
  try {
    const { page = 1, limit = 10, role, verified } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (role) query.role = role;
    if (verified !== undefined) query.isVerified = verified === 'true';

    const users = await User.find(query)
      .select('-password')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.json({
      users,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ban/Unban user
router.put('/users/:userId/toggle-ban', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // You can add a 'banned' field to user schema if needed
    res.json({
      message: 'User status updated',
      user: user.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all auctions with filters
router.get('/auctions/all', async (req, res) => {
  try {
    const { page = 1, limit = 10, status, category } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const auctions = await Auction.find(query)
      .populate('seller', 'fullName email')
      .populate('highestBidder', 'fullName email')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Auction.countDocuments(query);

    res.json({
      auctions,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: parseInt(page),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove auction (admin)
router.delete('/auctions/:auctionId', async (req, res) => {
  try {
    const auction = await Auction.findByIdAndDelete(req.params.auctionId);

    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' });
    }

    // Also delete related bids
    await Bid.deleteMany({ auction: req.params.auctionId });

    res.json({ message: 'Auction deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify user
router.put('/users/:userId/verify', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isVerified: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'User verified successfully',
      user: user.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get activity logs
router.get('/logs/activity', async (req, res) => {
  try {
    const recentBids = await Bid.find()
      .populate('bidder', 'fullName email')
      .populate('auction', 'title')
      .sort({ createdAt: -1 })
      .limit(20);

    const recentAuctions = await Auction.find()
      .populate('seller', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      recentBids,
      recentAuctions,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
