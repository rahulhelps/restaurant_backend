const Category = require("../models/Category");


// ADD CATEGORY
exports.addCategory = async (req, res) => {

  try {

    const category = new Category({
      name: req.body.name
    });

    await category.save();

    res.json({
      message: "Category added",
      data: category
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


// GET CATEGORIES
exports.getCategories = async (req, res) => {

  try {

    const categories = await Category.find();

    res.json(categories);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};