const Request = require('../models/Request');
const Item = require('../models/Item');

// @desc    Create borrow request
// @route   POST /api/requests
// @access  Private
const createRequest = async (req, res) => {
  try {
    const { itemId, message } = req.body;

    if (!itemId) {
      res.status(400);
      throw new Error('Please provide an item ID');
    }

    const item = await Item.findById(itemId);
    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }

    // Check if user is trying to borrow their own item
    if (item.owner.toString() === req.user.id) {
      res.status(400);
      throw new Error('You cannot borrow your own item');
    }

    const request = await Request.create({
      item: itemId,
      borrower: req.user.id,
      message
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get requests (for owner of items or borrower)
// @route   GET /api/requests
// @access  Private
const getRequests = async (req, res) => {
  try {
    // Get requests where user is the borrower
    const myRequests = await Request.find({ borrower: req.user.id })
      .populate('item')
      .populate('borrower', 'name email');

    // Get items owned by user
    const items = await Item.find({ owner: req.user.id });
    const itemIds = items.map(item => item._id);

    // Get requests for items owned by user
    const receivedRequests = await Request.find({ item: { $in: itemIds } })
      .populate('item')
      .populate('borrower', 'name email');

    res.status(200).json({
      myRequests,
      receivedRequests
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update request status
// @route   PUT /api/requests/:id
// @access  Private
const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findById(req.params.id).populate('item');

    if (!request) {
      res.status(404);
      throw new Error('Request not found');
    }

    // Check if logged in user is the owner of the item
    if (request.item.owner.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized. Only item owner can update request status');
    }

    if (!['Pending', 'Approved', 'Rejected', 'Returned'].includes(status)) {
      res.status(400);
      throw new Error('Invalid status');
    }

    request.status = status;
    await request.save();

    // Update item status based on request status
    if (status === 'Approved') {
      const item = await Item.findById(request.item._id);
      item.status = 'Borrowed';
      await item.save();
    } else if (status === 'Returned') {
      const item = await Item.findById(request.item._id);
      item.status = 'Available';
      await item.save();
    }

    res.status(200).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRequest,
  getRequests,
  updateRequestStatus
};
