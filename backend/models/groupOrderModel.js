const mongoose = require('mongoose');

const groupOrderSchema = mongoose.Schema(
  {
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Product',
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    participants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          ref: 'User',
        },
        quantity: {
          type: Number,
          required: true,
        },
      },
    ],
    targetQuantity: {
      type: Number,
      required: true,
    },
    currentQuantity: {
      type: Number,
      required: true,
      default: 0,
    },
    status: {
      type: String,
      required: true,
      enum: ['open', 'successful', 'failed', 'completed'],
      default: 'open',
    },
    price: {
      type: Number,
      required: true,
    },
    groupDiscountPrice: {
      type: Number,
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

groupOrderSchema.index({ location: '2dsphere' });

const GroupOrder = mongoose.model('GroupOrder', groupOrderSchema);

module.exports = GroupOrder;
