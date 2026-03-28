const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const storage = new CloudinaryStorage({
 cloudinary: cloudinary,
 params: {
  folder: "restaurant_foods",
  allowed_formats: ["jpg", "png", "jpeg"]
 }
});

const upload = multer({ storage });

module.exports = upload;