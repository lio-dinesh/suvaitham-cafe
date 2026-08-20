import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Menu item name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be positive'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Coffee', 'Tea & Infusions', 'Brunch & Savory', 'Bakery & Pastries', 'Signature Desserts'],
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    dietary: {
      type: [String],
      enum: ['Vegan', 'Vegetarian', 'Gluten-Free', 'Organic', 'Chef Special'],
      default: [],
    },
    prepTime: {
      type: String,
      default: '3-5 mins',
    },
  },
  {
    timestamps: true,
  }
);

export const MenuItem = mongoose.model('MenuItem', menuItemSchema);
