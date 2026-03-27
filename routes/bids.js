const express = require('express');
const Bid = require('../models/Bid');
const Auction = require('../models/Auction');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Place a bid
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { auctionId, amount } = req.body;

    if (!auctionId || !amount) {
      return res.status(400).json({ error: 'Auction ID and amount are required' });
    }

    const auction = await Auction.findById(auctionId);
    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' });
    }

    // Check if auction is still active
    if (auction.status !== 'active') {
      return res.status(400).json({ error: 'Auction is not active' });
    }

    if (new Date() > new Date(auction.endTime)) {
      auction.status = 'ended';
      await auction.save();
      return res.status(400).json({ error: 'Auction has ended' });
    }

    // Check bid amount
    if (amount <= auction.currentBid) {
      return res.status(400).json({
        error: `Bid must be higher than current bid (${auction.currentBid})`,
      });
    }

    // Check if bidder is not the seller
    if (auction.seller.toString() === req.user.id) {
      return res.status(400).json({ error: 'You cannot bid on your own auction' });
    }

    // Create bid
    const bid = new Bid({
      auction: auctionId,
      bidder: req.user.id,
      amount,
      previous_amount: auction.currentBid,
    });

    await bid.save();

    // Update auction
    auction.currentBid = amount;
    auction.highestBidder = req.user.id;
    auction.bids += 1;
    await auction.save();

    // Update user bid count
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { bidCount: 1 },
    });

    await bid.populate('bidder', 'fullName email profileImage');

    res.status(201).json({
      message: 'Bid placed successfully',
      bid,
      newCurrentBid: auction.currentBid,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get bid history for an auction
router.get('/auction/:auctionId', async (req, res) => {
  try {
    const bids = await Bid.find({ auction: req.params.auctionId })
      .populate('bidder', 'fullName email profileImage')
      .sort({ createdAt: -1 });

    const total = await Bid.countDocuments({ auction: req.params.auctionId });

    res.json({
      bids,
      total,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's bids
router.get('/user/:userId', authMiddleware, async (req, res) => {
  try {
    // Get auctions where user is the highest bidder
    const auctions = await Auction.find({ highestBidder: req.params.userId })
      .populate('seller', 'fullName email profileImage')
      .populate('highestBidder', 'fullName email profileImage')
      .sort({ createdAt: -1 });

    res.json(auctions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
