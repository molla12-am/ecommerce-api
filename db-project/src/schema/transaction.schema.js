import mongoose, { Schema } from "mongoose";

const paymentSchema = new Schema({

    // references the user who made the payment
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // payment amount in dollars
    amount: {
        type: Number,
        required: true,
        min: 0
    },

    // current state of the payment
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },

    // when the payment was created
    createdAt: {
        type: Date,
        default: Date.now
    }

}, {
    toJSON: {
        transform: function(doc, ret) {
            delete ret.__v;
            delete ret._id;
            return ret;
        }
    }
});
 paymentSchema.index({ userId: 1, status: 1, createdAt: -1 });

export default mongoose.model('Payment', paymentSchema);