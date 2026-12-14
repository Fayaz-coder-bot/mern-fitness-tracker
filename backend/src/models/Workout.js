const mongoose = require('mongoose');
const { WORKOUT_CATEGORIES } = require('../config/constants');

const exerciseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sets: { type: Number, default: 0, min: 0 },
    reps: { type: Number, default: 0, min: 0 },
    weight: { type: Number, default: 0, min: 0 },
    notes: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    category: {
      type: String,
      enum: WORKOUT_CATEGORIES,
      default: 'other',
    },
    exercises: { type: [exerciseSchema], default: [] },
    tags: { type: [String], default: [] },
    date: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

workoutSchema.index({ user: 1, date: -1 });
workoutSchema.index({ user: 1, category: 1 });
workoutSchema.index({ user: 1, title: 'text', 'exercises.name': 'text' });

module.exports = mongoose.model('Workout', workoutSchema);