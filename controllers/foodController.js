const Food = require("../models/Food");


// ADD FOOD
exports.addFood = async (req, res) => {

 try {

  const { name, description, price, category } = req.body;

  const image = req.file.path;

  const newFood = new Food({
   name,
   description,
   price,
   category,
   image
  });

  await newFood.save();

  res.json({
   message: "Food added successfully",
   data: newFood
  });

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};


// GET ALL FOODS
exports.getFoods = async (req, res) => {

  try {

    const foods = await Food.find();

    res.json(foods);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


// GET FOOD BY ID
exports.getFoodById = async (req, res) => {

  try {

    const food = await Food.findById(req.params.id);

    res.json(food);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};

// UPDATE FOOD
exports.updateFood = async (req, res) => {

  try {

    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Food updated successfully",
      data: food
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};

// DELETE FOOD
exports.deleteFood = async (req, res) => {

  try {

    await Food.findByIdAndDelete(req.params.id);

    res.json({
      message: "Food deleted successfully"
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};

// GET FOODS BY CATEGORY

exports.getFoodsByCategory = async (req, res) => {

 try {

  const foods = await Food.find({
   category: req.params.category
  });

  res.json(foods);

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};