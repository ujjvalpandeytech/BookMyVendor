import mongoose from "mongoose";

const vendorProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    businessName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    businessPhone: {
      type: String,
      trim: true,
    },

    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      postalCode: { type: String, trim: true },
      country: { type: String, default: "India" },
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
      },
      coordinates: {
        type: [Number],
        validate: {
          validator(value) {
            return (
              value.length === 2 &&
              value.every(Number.isFinite) &&
              value[0] >= -180 &&
              value[0] <= 180 &&
              value[1] >= -90 &&
              value[1] <= 90
            );
          },
          message: "Invalid coordinates",
        },
      },
    },

    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    verificationNote: {
      type: String,
      maxlength: 500,
      default: "",
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isDemo: {
  type: Boolean,
  default: false,
},

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalReviews: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

vendorProfileSchema.index({
  verificationStatus: 1,
  isAvailable: 1,
});

vendorProfileSchema.index({
  location: "2dsphere",
});

vendorProfileSchema.index({
  businessName: "text",
  description: "text",
});

const VendorProfile = mongoose.model(
  "VendorProfile",
  vendorProfileSchema
);

export default VendorProfile;