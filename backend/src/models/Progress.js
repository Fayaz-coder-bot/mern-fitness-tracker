const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    weight: { type: Number, min: 0 },
    measurements: {
      chest: { type: Number, min: 0, default: 0 },
      waist: { type: Number, min: 0, default: 0 },
      arms: { type: Number, min: 0, default: 0 },
      thighs: { type: Number, min: 0, default: 0 },
    },
    performance: {
      runTime: { type: Number, min: 0, default: 0 },
      liftingWeight: { type: Number, min: 0, default: 0 },
    },
    date: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

progressSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Progress', progressSchema);