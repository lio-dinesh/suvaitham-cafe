import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Author name is required'],
    },
    role: {
      type: String,
      default: 'Guest',
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5,
    },
    review: {
      type: String,
      required: [true, 'Review body is required'],
    },
    avatar: {
      type: String,
      default: '',
    },
    date: {
      type: String,
      default: 'Recently',
    },
  },
  {
    timestamps: true,
  }
);

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
