import mongoose, { Schema } from "mongoose"
import { type } from "node:os";
const redisProductSchema = new Schema({
  itemId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true, // Removes accidental whitespace from the beginning/end
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be a negative number'] // Prevents negative pricing
  },
  status: {
    type: String,
    required: true,
    trim: true,
    enum: ['completed', 'pending']
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    trim: true,
    lowercase: true // Normalizes categories (e.g., 'Electronics' becomes 'electronics')
  },
  stockQuantity: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: [0, 'Stock quantity cannot be negative'],
    validate: {
      validator: Number.isInteger,
      message: 'Stock quantity must be a whole number (integer)'
    }
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  }

}, {
  timestamps: true
});

// Check if the model already exists in Mongoose's compilation cache before declaring it
const product = mongoose.models.redisProduct || mongoose.model('redisProduct', redisProductSchema);
export default product;