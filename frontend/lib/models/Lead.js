import mongoose from 'mongoose';

/**
 * Lead Schema — represents a consultation request from the website form.
 * Uses the `mongoose.models.Lead || ...` pattern to prevent model
 * recompilation errors across hot-reloads in serverless environments.
 */
const leadSchema = new mongoose.Schema(
  {
    // ── Personal Details ──────────────────────────────────────────────
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [20, 'Phone number cannot exceed 20 characters'],
    },

    // ── Consultation Details ──────────────────────────────────────────
    treatment: {
      type: String,
      required: [true, 'Treatment interest is required'],
      trim: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },

    // ── Internal Tracking ─────────────────────────────────────────────
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Consulted', 'Converted', 'Closed'],
      default: 'New',
    },
    source: {
      type: String,
      default: 'Website Form',
    },
  },
  {
    timestamps: true, // Automatically adds createdAt & updatedAt
  }
);

export default mongoose.models.Lead || mongoose.model('Lead', leadSchema);
