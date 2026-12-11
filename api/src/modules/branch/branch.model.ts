import mongoose, { Schema } from 'mongoose';
import { IBranch } from './branch.interface.js';

// NOTE: Temporary Mongoose model in existing scaffold. Approved decision requires MongoDB Native Driver (no Mongoose).
const branchSchema = new Schema<IBranch>(
  {
    branchCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    district: {
      type: String,
      required: true,
      trim: true,
    },
    area: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Branch = mongoose.model<IBranch>('Branch', branchSchema);


