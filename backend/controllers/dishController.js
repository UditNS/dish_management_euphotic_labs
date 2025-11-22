import Dish from '../models/dish.js';

// @desc    Get all dishes
// @route   GET /api/dishes
// @access  Public
export const getAllDishes = async (req, res) => {
  try {
    const dishes = await Dish.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: dishes.length,
      data: dishes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dishes',
      error: error.message,
    });
  }
};

// @desc    Get single dish by ID
// @route   GET /api/dishes/:id
// @access  Public
export const getDishById = async (req, res) => {
  try {
    const dish = await Dish.findOne({ dishId: req.params.id });
    
    if (!dish) {
      return res.status(404).json({
        success: false,
        message: 'Dish not found',
      });
    }

    res.status(200).json({
      success: true,
      data: dish,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dish',
      error: error.message,
    });
  }
};

// @desc    Toggle published status of a dish
// @route   PATCH /api/dishes/:id/toggle
// @access  Public
export const togglePublishStatus = async (req, res) => {
  try {
    const dish = await Dish.findOne({ dishId: req.params.id });

    if (!dish) {
      return res.status(404).json({
        success: false,
        message: 'Dish not found',
      });
    }

    dish.isPublished = !dish.isPublished;
    await dish.save();

    res.status(200).json({
      success: true,
      message: `Dish ${dish.isPublished ? 'published' : 'unpublished'} successfully`,
      data: dish,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling publish status',
      error: error.message,
    });
  }
};

// @desc    Create a new dish
// @route   POST /api/dishes
// @access  Public
export const createDish = async (req, res) => {
  try {
    const { dishId, dishName, imageUrl, isPublished } = req.body;

    // Check if dish already exists
    const existingDish = await Dish.findOne({ dishId });
    if (existingDish) {
      return res.status(400).json({
        success: false,
        message: 'Dish with this ID already exists',
      });
    }

    const dish = await Dish.create({
      dishId,
      dishName,
      imageUrl,
      isPublished: isPublished || false,
    });

    res.status(201).json({
      success: true,
      message: 'Dish created successfully',
      data: dish,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating dish',
      error: error.message,
    });
  }
};

// @desc    Update a dish
// @route   PUT /api/dishes/:id
// @access  Public
export const updateDish = async (req, res) => {
  try {
    const { dishName, imageUrl, isPublished } = req.body;

    const dish = await Dish.findOne({ dishId: req.params.id });

    if (!dish) {
      return res.status(404).json({
        success: false,
        message: 'Dish not found',
      });
    }

    dish.dishName = dishName || dish.dishName;
    dish.imageUrl = imageUrl || dish.imageUrl;
    dish.isPublished = isPublished !== undefined ? isPublished : dish.isPublished;

    await dish.save();

    res.status(200).json({
      success: true,
      message: 'Dish updated successfully',
      data: dish,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating dish',
      error: error.message,
    });
  }
};

// @desc    Delete a dish
// @route   DELETE /api/dishes/:id
// @access  Public
export const deleteDish = async (req, res) => {
  try {
    const dish = await Dish.findOneAndDelete({ dishId: req.params.id });

    if (!dish) {
      return res.status(404).json({
        success: false,
        message: 'Dish not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Dish deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting dish',
      error: error.message,
    });
  }
};