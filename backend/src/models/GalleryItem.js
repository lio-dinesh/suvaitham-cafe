import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Ambiance', 'Coffee & Brews', 'Cuisine & Bakery', 'Roastery & Craft'],
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    aspectRatio: {
      type: String,
      enum: ['tall', 'wide', 'square'],
      default: 'square',
    },
    caption: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export const GalleryItem = mongoose.model('GalleryItem', galleryItemSchema);
