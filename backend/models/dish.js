import mongoose from 'mongoose';

const dishSchema = new mongoose.Schema(
    {
        dishId: {
            type: String,
            required: true,
            unique: true,
        },
        dishName: {
            type: String,
            required: true,
            trim: true,
        },
            imageUrl: {
            type: String,
            required: true,
        },
            isPublished: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
dishSchema.index({ dishId: 1 });
dishSchema.index({ isPublished: 1 });

const Dish = mongoose.model('Dish', dishSchema);

export default Dish;