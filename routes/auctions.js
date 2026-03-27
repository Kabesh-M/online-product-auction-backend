const express = require('express');
const Auction = require('../models/Auction');
const Bid = require('../models/Bid');
const { authMiddleware } = require('../middleware/auth');
const { validateAuctionData } = require('../utils/validators');

const router = express.Router();

// Get all auctions
router.get('/', async (req, res) => {
  try {
    const { category, status, page = 1, limit = 10 } = req.query;

    let query = {};
    if (category) query.category = category;
    if (status) query.status = status;

    const skip = (page - 1) * limit;
    const auctions = await Auction.find(query)
      .populate('seller', 'fullName email profileImage')
      .populate('highestBidder', 'fullName email profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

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

// Get auction by ID
router.get('/:id([0-9a-fA-F]{24})', async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id)
      .populate('seller', 'fullName email profileImage rating')
      .populate('highestBidder', 'fullName email profileImage');

    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' });
    }

    // Increment view count
    await Auction.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });

    // Get bid history
    const bidHistory = await Bid.find({ auction: req.params.id })
      .populate('bidder', 'fullName email profileImage')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({ auction, bidHistory });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create auction
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, category, startingPrice, endTime, image } = req.body;

    // Validate
    const validation = validateAuctionData({
      title,
      description,
      category,
      startingPrice,
      endTime,
    });

    if (!validation.isValid) {
      return res.status(400).json({ errors: validation.errors });
    }

    const auction = new Auction({
      title,
      description,
      category,
      startingPrice,
      currentBid: startingPrice,
      endTime,
      image,
      seller: req.user.id,
    });

    await auction.save();
    await auction.populate('seller', 'fullName email profileImage');

    // Update user auction count
    await require('../models/User').findByIdAndUpdate(req.user.id, {
      $inc: { auctionsCreated: 1 },
    });

    res.status(201).json({
      message: 'Auction created successfully',
      auction,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update auction
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' });
    }

    // Check if user is seller
    if (auction.seller.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only update your own auctions' });
    }

    // Check if auction has bids
    if (auction.bids > 0) {
      return res.status(400).json({ error: 'Cannot update auction with existing bids' });
    }

    const { title, description, category, startingPrice, endTime, image } = req.body;

    if (title) auction.title = title;
    if (description) auction.description = description;
    if (category) auction.category = category;
    if (startingPrice) {
      auction.startingPrice = startingPrice;
      auction.currentBid = startingPrice;
    }
    if (endTime) auction.endTime = endTime;
    if (image) auction.image = image;

    auction.updatedAt = Date.now();
    await auction.save();

    res.json({ message: 'Auction updated successfully', auction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel auction
router.put('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' });
    }

    if (auction.seller.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only cancel your own auctions' });
    }

    auction.status = 'cancelled';
    await auction.save();

    res.json({ message: 'Auction cancelled successfully', auction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's auctions
router.get('/user/:userId', async (req, res) => {
  try {
    const auctions = await Auction.find({ seller: req.params.userId })
      .populate('seller', 'fullName email profileImage')
      .populate('highestBidder', 'fullName email profileImage')
      .sort({ createdAt: -1 });

    res.json(auctions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
